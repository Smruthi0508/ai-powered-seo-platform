
import ipaddress
import re
import socket
from urllib.parse import urljoin, urlparse
from xml.etree import ElementTree

import requests
from bs4 import BeautifulSoup


# ============================================================
# RANKPULSE BY VEYOR LABS
# AI-POWERED SEO ANALYSIS ENGINE
# Weighted + Rule-Based Scoring System
# ============================================================

MAX_RESPONSE_SIZE = 2 * 1024 * 1024
MAX_REDIRECTS = 5
MAX_PAGE_TEXT_LENGTH = 10000
REQUEST_TIMEOUT = 15

USER_AGENT = "RankPulse-SEO-Analyzer/2.0"


# ============================================================
# 1. URL VALIDATION AND SECURITY
# ============================================================

def validate_public_url(url):
    """Validate URL and prevent access to private IP addresses."""

    try:
        parsed = urlparse(url)

        if parsed.scheme not in ("http", "https"):
            raise ValueError(
                "Only HTTP and HTTPS URLs are supported."
            )

        if not parsed.hostname:
            raise ValueError(
                "Invalid URL. Please provide a valid hostname."
            )

        if parsed.username or parsed.password:
            raise ValueError(
                "URLs containing login credentials are not allowed."
            )

        hostname = parsed.hostname

        try:
            ip_addresses = [
                ipaddress.ip_address(hostname)
            ]

        except ValueError:
            try:
                resolved = socket.getaddrinfo(
                    hostname,
                    None,
                    type=socket.SOCK_STREAM
                )

                ip_addresses = list({
                    ipaddress.ip_address(item[4][0])
                    for item in resolved
                })

            except socket.gaierror:
                raise ValueError(
                    "Website hostname could not be resolved."
                )

        if not ip_addresses:
            raise ValueError(
                "Website IP address could not be resolved."
            )

        for ip in ip_addresses:
            if not ip.is_global:
                raise ValueError(
                    "Private or non-public IP addresses are not allowed."
                )

        return True

    except ValueError:
        raise

    except Exception:
        raise ValueError("Invalid website URL.")


# ============================================================
# 2. SAFE WEBSITE FETCHING
# ============================================================

def fetch_resource(
    url,
    max_size=MAX_RESPONSE_SIZE,
    allow_http_errors=False
):
    """
    Fetch a URL with manual redirect validation.

    Optional resources can return HTTP errors without raising
    an exception so that missing sitemap files can be identified.
    """

    current_url = url

    headers = {
        "User-Agent": USER_AGENT,
        "Accept": (
            "text/html,application/xhtml+xml,"
            "application/xml,text/plain,*/*"
        )
    }

    for redirect_count in range(MAX_REDIRECTS + 1):

        validate_public_url(current_url)

        try:
            with requests.Session() as session:

                session.trust_env = False

                response = session.get(
                    current_url,
                    headers=headers,
                    timeout=REQUEST_TIMEOUT,
                    allow_redirects=False,
                    stream=True
                )

                if (
                    response.is_redirect
                    or response.is_permanent_redirect
                ):
                    location = response.headers.get("Location")
                    response.close()

                    if not location:
                        raise RuntimeError(
                            "Website returned an invalid redirect."
                        )

                    if redirect_count >= MAX_REDIRECTS:
                        raise RuntimeError(
                            "Website exceeded the maximum redirect limit."
                        )

                    current_url = urljoin(
                        current_url,
                        location
                    )

                    continue

                if (
                    response.status_code >= 400
                    and not allow_http_errors
                ):
                    status_code = response.status_code
                    response.close()

                    raise RuntimeError(
                        f"Website returned HTTP {status_code}."
                    )

                content_length = response.headers.get(
                    "Content-Length"
                )

                if content_length:
                    try:
                        if int(content_length) > max_size:
                            response.close()

                            raise RuntimeError(
                                "Website response is too large to analyze."
                            )

                    except ValueError:
                        pass

                content = bytearray()

                for chunk in response.iter_content(
                    chunk_size=8192
                ):
                    if not chunk:
                        continue

                    content.extend(chunk)

                    if len(content) > max_size:
                        response.close()

                        raise RuntimeError(
                            "Website response exceeded the allowed size."
                        )

                result = {
                    "status_code": response.status_code,
                    "headers": dict(response.headers),
                    "content": bytes(content),
                    "url": current_url
                }

                response.close()

                return result

        except (ValueError, RuntimeError):
            raise

        except requests.RequestException as error:
            raise RuntimeError(
                f"Unable to access the website: {error}"
            )

    raise RuntimeError(
        "Unable to complete website redirects."
    )



def fetch_website(url):
    """Fetch and validate the main HTML webpage."""

    if not isinstance(url, str) or not url.strip():
        raise ValueError(
            "Please enter a website URL."
        )

    url = url.strip()

    if "://" not in url:
        url = "https://" + url

    validate_public_url(url)

    result = fetch_resource(url)

    content_type = ""

    for header_name, header_value in result["headers"].items():
        if header_name.lower() == "content-type":
            content_type = header_value.lower()
            break

    is_html_content_type = (
        "text/html" in content_type
        or "application/xhtml+xml" in content_type
    )

    # Fallback: identify HTML from the actual response body
    body_start = result["content"][:2048].lstrip().lower()

    looks_like_html = (
        b"<!doctype html" in body_start
        or b"<html" in body_start
        or b"<head" in body_start
    )

    if not is_html_content_type and not looks_like_html:
        raise RuntimeError(
            f"The URL did not return HTML. Content-Type: "
            f"{content_type or 'Not provided'}"
        )

    return result


def fetch_optional_resource(url):
    """Fetch optional resources without failing the main audit."""

    try:
        return fetch_resource(
            url,
            max_size=1024 * 1024,
            allow_http_errors=True
        )

    except (ValueError, RuntimeError):
        return None


# ============================================================
# 3. PAGE CONTENT EXTRACTION
# ============================================================

def extract_page_content(soup):
    """Extract readable webpage text for Gemini AI analysis."""

    cleaned_soup = BeautifulSoup(
        str(soup),
        "html.parser"
    )

    unwanted_tags = [
        "script",
        "style",
        "noscript",
        "svg",
        "iframe",
        "nav",
        "footer",
        "form",
        "template"
    ]

    for tag in unwanted_tags:
        for element in cleaned_soup.find_all(tag):
            element.decompose()

    body = cleaned_soup.body or cleaned_soup

    page_text = body.get_text(
        separator=" ",
        strip=True
    )

    page_text = re.sub(
        r"\s+",
        " ",
        page_text
    )

    return page_text[:MAX_PAGE_TEXT_LENGTH]


# ============================================================
# 4. SCORING HELPERS
# ============================================================

def make_check(
    status,
    value,
    points,
    max_points,
    message
):
    return {
        "status": status,
        "value": value,
        "points": round(points, 2),
        "max_points": max_points,
        "message": message
    }


def calculate_final_score(checks):
    """
    Calculate a normalized SEO score out of 100.

    Not-applicable checks are excluded from the denominator.
    This prevents unavailable checks from receiving free points.
    """

    earned_points = 0
    applicable_points = 0

    for check in checks.values():

        if check["status"] == "not_applicable":
            continue

        earned_points += check["points"]
        applicable_points += check["max_points"]

    if applicable_points == 0:
        return 0

    return round(
        (earned_points / applicable_points) * 100
    )


# ============================================================
# 5. MAIN SEO ANALYSIS
# ============================================================

def analyze_website(url):

    page = fetch_website(url)

    soup = BeautifulSoup(
        page["content"],
        "html.parser"
    )

    final_url = page["url"]

    page_content = extract_page_content(soup)

    checks = {}
    recommendations = []

    # --------------------------------------------------------
    # A. PAGE TITLE - 20 POINTS
    # --------------------------------------------------------

    title_tag = soup.find("title")

    title = (
        title_tag.get_text(strip=True)
        if title_tag
        else ""
    )

    title_length = len(title)

    if not title:

        title_points = 0
        title_status = "fail"

        title_message = "Page title is missing."

        recommendations.append(
            "Add a descriptive and unique page title."
        )

    else:

        title_points = 10
        title_status = "pass"

        title_message = "Page title is present."

        if 30 <= title_length <= 60:

            title_points += 10

        elif (
            20 <= title_length < 30
            or 61 <= title_length <= 70
        ):

            title_points += 5
            title_status = "warning"

            title_message = (
                "Page title is present but its length "
                "could be improved."
            )

            recommendations.append(
                "Adjust the page title to approximately 30-60 characters."
            )

        else:

            title_points += 2
            title_status = "warning"

            title_message = (
                "Page title is present but its length "
                "is outside the recommended range."
            )

            recommendations.append(
                "Improve the page title length. Aim for approximately 30-60 characters."
            )

    checks["title"] = make_check(
        title_status,
        title if title else "Missing",
        title_points,
        20,
        title_message
    )

    # --------------------------------------------------------
    # B. META DESCRIPTION - 15 POINTS
    # --------------------------------------------------------

    meta_description_tag = soup.find(
        "meta",
        attrs={
            "name": re.compile(
                r"^description$",
                re.I
            )
        }
    )

    meta_description = ""

    if meta_description_tag:

        meta_description = (
            meta_description_tag.get("content") or ""
        ).strip()

    description_length = len(meta_description)

    if not meta_description:

        description_points = 0
        description_status = "fail"

        description_message = (
            "Meta description is missing."
        )

        recommendations.append(
            "Add a meaningful meta description to the webpage."
        )

    else:

        description_points = 7
        description_status = "pass"

        description_message = (
            "Meta description is present."
        )

        if 120 <= description_length <= 160:

            description_points += 8

        elif (
            100 <= description_length < 120
            or 161 <= description_length <= 180
        ):

            description_points += 5
            description_status = "warning"

            description_message = (
                "Meta description is present but its length "
                "could be improved."
            )

            recommendations.append(
                "Improve the meta description length to approximately 120-160 characters."
            )

        else:

            description_points += 2
            description_status = "warning"

            description_message = (
                "Meta description length is outside "
                "the recommended range."
            )

            recommendations.append(
                "Adjust the meta description to approximately 120-160 characters."
            )

    checks["meta_description"] = make_check(
        description_status,
        meta_description if meta_description else "Missing",
        description_points,
        15,
        description_message
    )

    # --------------------------------------------------------
    # C. H1 HEADING - 15 POINTS
    # --------------------------------------------------------

    h1_tags = soup.find_all("h1")

    h1_count = len(h1_tags)

    if h1_count == 0:

        h1_points = 0
        h1_status = "fail"

        h1_message = "No H1 heading was found."

        recommendations.append(
            "Add a clear primary H1 heading to the webpage."
        )

    elif h1_count == 1:

        h1_points = 15
        h1_status = "pass"

        h1_message = (
            "Exactly one H1 heading was found."
        )

    else:

        h1_points = 10
        h1_status = "warning"

        h1_message = (
            f"{h1_count} H1 headings were found."
        )

        recommendations.append(
            "Review multiple H1 headings and maintain a clear primary heading structure."
        )

    h1_value = (
        h1_tags[0].get_text(" ", strip=True)
        if h1_count
        else "Missing"
    )

    checks["h1"] = make_check(
        h1_status,
        h1_value,
        h1_points,
        15,
        h1_message
    )

    # --------------------------------------------------------
    # D. IMAGE ALT TEXT - 10 POINTS
    # --------------------------------------------------------

    images = soup.find_all("img")

    total_images = len(images)

    images_with_alt = sum(
        1
        for image in images
        if image.get("alt") is not None
        and bool(image.get("alt").strip())
    )

    missing_alt = total_images - images_with_alt

    if total_images == 0:

        image_points = 0
        image_status = "not_applicable"

        image_message = (
            "No images were found on this webpage."
        )

        image_value = "No images found"

    else:

        image_ratio = images_with_alt / total_images

        image_points = round(
            10 * image_ratio,
            2
        )

        if missing_alt == 0:

            image_status = "pass"

            image_message = (
                "All detected images have non-empty alt text."
            )

        else:

            image_status = "warning"

            image_message = (
                f"{missing_alt} out of {total_images} images "
                "are missing meaningful alt text."
            )

            recommendations.append(
                f"Add meaningful alt text to {missing_alt} images."
            )

        image_value = (
            f"{images_with_alt}/{total_images} images have alt text"
        )

    checks["images"] = make_check(
        image_status,
        image_value,
        image_points,
        10,
        image_message
    )

    # --------------------------------------------------------
    # E. INTERNAL AND EXTERNAL LINKS - 10 POINTS
    # --------------------------------------------------------

    links = soup.find_all("a")

    valid_links = [
        link
        for link in links
        if link.get("href")
        and link.get("href").strip()
    ]

    source_hostname = (
        urlparse(final_url).hostname or ""
    ).lower()

    internal_links = 0
    external_links = 0

    for link in valid_links:

        href = link.get("href", "").strip()

        parsed_link = urlparse(
            urljoin(final_url, href)
        )

        link_hostname = (
            parsed_link.hostname or ""
        ).lower()

        if (
            not link_hostname
            or link_hostname == source_hostname
        ):

            internal_links += 1

        else:

            external_links += 1

    total_links = len(valid_links)

    if total_links == 0:

        link_points = 0
        link_status = "fail"

        link_message = "No usable links were found."

        recommendations.append(
            "Add relevant internal and external links where appropriate."
        )

    else:

        link_points = 4

        if internal_links > 0:
            link_points += 3

        if external_links > 0:
            link_points += 3

        link_status = (
            "pass"
            if link_points == 10
            else "warning"
        )

        link_message = (
            f"{internal_links} internal links and "
            f"{external_links} external links were detected."
        )

        if link_points < 10:

            recommendations.append(
                "Review your internal and external linking structure."
            )

    links_without_href = len(links) - total_links

    if links_without_href > 0:

        link_status = "warning"

        link_message += (
            f" {links_without_href} anchor elements "
            "have no usable href."
        )

        recommendations.append(
            "Review anchor elements that are missing valid href attributes."
        )

    checks["links"] = make_check(
        link_status,
        f"{total_links} links",
        link_points,
        10,
        link_message
    )

    # ========================================================
    # 6. TECHNICAL SEO CHECKS - 30 POINTS
    # ========================================================

    # --------------------------------------------------------
    # F. HTTPS SECURITY - 8 POINTS
    # --------------------------------------------------------

    is_https = (
        urlparse(final_url).scheme.lower() == "https"
    )

    if is_https:

        checks["https"] = make_check(
            "pass",
            "HTTPS enabled",
            8,
            8,
            "The webpage uses HTTPS."
        )

    else:

        checks["https"] = make_check(
            "fail",
            "HTTP detected",
            0,
            8,
            "The webpage does not use HTTPS."
        )

        recommendations.append(
            "Secure your website by enabling HTTPS with a valid SSL certificate."
        )

    # --------------------------------------------------------
    # G. CANONICAL URL - 6 POINTS
    # --------------------------------------------------------

    canonical_tags = soup.find_all(
        "link",
        rel=lambda value: (
            value
            and "canonical" in [
                item.lower()
                for item in (
                    value
                    if isinstance(value, list)
                    else value.split()
                )
            ]
        )
    )

    canonical_href = ""

    if canonical_tags:

        canonical_href = (
            canonical_tags[0].get("href") or ""
        ).strip()

    if canonical_href:

        canonical_url = urljoin(
            final_url,
            canonical_href
        )

        parsed_canonical = urlparse(
            canonical_url
        )

        if (
            parsed_canonical.scheme in ("http", "https")
            and parsed_canonical.hostname
            and len(canonical_tags) == 1
        ):

            checks["canonical"] = make_check(
                "pass",
                canonical_url,
                6,
                6,
                "A valid canonical URL was found."
            )

        else:

            checks["canonical"] = make_check(
                "warning",
                canonical_href,
                3,
                6,
                "Canonical URL may be invalid or multiple canonical tags exist."
            )

            recommendations.append(
                "Review the canonical URL and ensure there is one valid canonical tag."
            )

    else:

        checks["canonical"] = make_check(
            "warning",
            "Missing",
            3,
            6,
            "No canonical URL was found."
        )

        recommendations.append(
            "Add a canonical URL to help search engines identify the preferred page URL."
        )

    # --------------------------------------------------------
    # H. MOBILE VIEWPORT - 5 POINTS
    # --------------------------------------------------------

    viewport_tag = soup.find(
        "meta",
        attrs={
            "name": re.compile(
                r"^viewport$",
                re.I
            )
        }
    )

    if (
        viewport_tag
        and viewport_tag.get("content", "").strip()
    ):

        checks["viewport"] = make_check(
            "pass",
            viewport_tag.get("content"),
            5,
            5,
            "A mobile viewport meta tag was found."
        )

    else:

        checks["viewport"] = make_check(
            "fail",
            "Missing",
            0,
            5,
            "Mobile viewport meta tag is missing."
        )

        recommendations.append(
            "Add a responsive mobile viewport meta tag."
        )

    # --------------------------------------------------------
    # I. ROBOTS DIRECTIVES - 5 POINTS
    # --------------------------------------------------------

    robots_meta = soup.find_all(
        "meta",
        attrs={
            "name": re.compile(
                r"^robots$",
                re.I
            )
        }
    )

    googlebot_meta = soup.find_all(
        "meta",
        attrs={
            "name": re.compile(
                r"^googlebot$",
                re.I
            )
        }
    )

    robots_header = page["headers"].get(
        "X-Robots-Tag",
        ""
    )

    directive_values = [robots_header]

    for tag in robots_meta + googlebot_meta:

        directive_values.append(
            tag.get("content", "")
        )

    directives = " ".join(
        directive_values
    ).lower()

    noindex_found = bool(
        re.search(
            r"(?<![a-z0-9_-])noindex(?![a-z0-9_-])",
            directives
        )
    )

    if noindex_found:

        checks["robots"] = make_check(
            "fail",
            "Noindex directive detected",
            0,
            5,
            "A noindex directive was detected and may prevent search indexing."
        )

        recommendations.append(
            "Review the noindex directive if this page should appear in search results."
        )

    else:

        checks["robots"] = make_check(
            "pass",
            "No noindex directive detected",
            5,
            5,
            "No noindex directive was detected in the page robots metadata or response headers."
        )

    # --------------------------------------------------------
    # J. XML SITEMAP AVAILABILITY - 6 POINTS
    # --------------------------------------------------------

    sitemap_urls = []

    robots_url = urljoin(
        final_url,
        "/robots.txt"
    )

    robots_result = fetch_optional_resource(
        robots_url
    )

    robots_status = None

    if robots_result:

        robots_status = robots_result["status_code"]

        robots_text = robots_result["content"].decode(
            "utf-8",
            errors="ignore"
        )

        for line in robots_text.splitlines():

            if line.strip().lower().startswith("sitemap:"):

                sitemap_url = line.split(
                    ":",
                    1
                )[1].strip()

                if sitemap_url:
                    sitemap_urls.append(sitemap_url)

    default_sitemap = urljoin(
        final_url,
        "/sitemap.xml"
    )

    if default_sitemap not in sitemap_urls:
        sitemap_urls.append(default_sitemap)

    sitemap_found = False
    sitemap_inaccessible = False

    for sitemap_url in sitemap_urls:

        sitemap_result = fetch_optional_resource(
            sitemap_url
        )

        if sitemap_result is None:

            sitemap_inaccessible = True
            continue

        if sitemap_result["status_code"] == 200:

            try:

                root = ElementTree.fromstring(
                    sitemap_result["content"]
                )

                root_name = root.tag.split(
                    "}"
                )[-1].lower()

                if root_name in (
                    "urlset",
                    "sitemapindex"
                ):

                    sitemap_found = True
                    break

            except ElementTree.ParseError:
                continue

        else:

            if sitemap_result["status_code"] != 404:
                sitemap_inaccessible = True

    if sitemap_found:

        checks["sitemap"] = make_check(
            "pass",
            "XML sitemap found",
            6,
            6,
            "A valid XML sitemap was detected."
        )

    elif sitemap_inaccessible or (
        robots_status not in (None, 200, 404)
    ):

        checks["sitemap"] = make_check(
            "not_applicable",
            "Could not verify",
            0,
            6,
            "Sitemap availability could not be reliably verified."
        )

    else:

        checks["sitemap"] = make_check(
            "fail",
            "Sitemap not found",
            0,
            6,
            "No valid XML sitemap was detected at the checked locations."
        )

        recommendations.append(
            "Create an XML sitemap and make it accessible to search engines."
        )

    # ========================================================
    # 7. FINAL SCORE AND RESULT
    # ========================================================

    seo_score = calculate_final_score(
        checks
    )

    return {
        "url": final_url,
        "seo_score": seo_score,
        "page_content": page_content,
        "checks": checks,
        "recommendations": recommendations
    }
