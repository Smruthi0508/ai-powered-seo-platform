
import React, {
  createContext,
  useContext,
  useState,
  useEffect
} from 'react';

import { analyzeWebsite } from '../services/api';

const AuditContext = createContext(null);

const STORAGE_KEY = 'rankpulse_audit_data';

// Safely load saved data when the app starts
const loadSavedData = () => {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData) {
      const parsed = JSON.parse(savedData);

      return {
        activeTab: parsed.activeTab || 'dashboard',
        currentUrl: parsed.currentUrl || '',
        activeAudit: parsed.activeAudit || null,
        analysesHistory: Array.isArray(parsed.analysesHistory)
          ? parsed.analysesHistory
          : [],
        resolvedIssues: Array.isArray(parsed.resolvedIssues)
          ? new Set(parsed.resolvedIssues)
          : new Set()
      };
    }
  } catch (error) {
    console.error('Could not load saved RankPulse data:', error);
  }

  return {
    activeTab: 'dashboard',
    currentUrl: '',
    activeAudit: null,
    analysesHistory: [],
    resolvedIssues: new Set()
  };
};

export function AuditProvider({ children }) {
  // Restore previous data when the application loads
  const [initialData] = useState(loadSavedData);

  const [activeTab, setActiveTab] = useState(initialData.activeTab);
  const [currentUrl, setCurrentUrl] = useState(initialData.currentUrl);
  const [activeAudit, setActiveAudit] = useState(initialData.activeAudit);
  const [analysesHistory, setAnalysesHistory] = useState(
    initialData.analysesHistory
  );

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState({
    text: '',
    percentage: 0
  });

  const [errorMessage, setErrorMessage] = useState('');

  const [resolvedIssues, setResolvedIssues] = useState(
    initialData.resolvedIssues
  );

  // Automatically save important application data
  useEffect(() => {
    try {
      const dataToSave = {
        activeTab,
        currentUrl,
        activeAudit,
        analysesHistory,
        resolvedIssues: Array.from(resolvedIssues)
      };

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(dataToSave)
      );
    } catch (error) {
      console.error('Could not save RankPulse data:', error);
    }
  }, [
    activeTab,
    currentUrl,
    activeAudit,
    analysesHistory,
    resolvedIssues
  ]);

  // URL Validation helper
  const validateUrl = (url) => {
    if (!url || !url.trim()) {
      return 'Please enter a website URL.';
    }

    const trimmed = url.trim();

    const urlPattern =
      /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(:\d+)?(\/.*)?$/i;

    if (!urlPattern.test(trimmed)) {
      return 'Please enter a valid URL (e.g. https://example.com or techstart.io)';
    }

    return '';
  };

  // Run SEO analysis
  const runAnalysis = async (urlToAnalyze, targetPage = 'report') => {
    const error = validateUrl(urlToAnalyze);

    if (error) {
      setErrorMessage(error);
      return false;
    }

    setErrorMessage('');
    setIsAnalyzing(true);

    setAnalysisProgress({
      text: 'Initializing SEO audit scanner...',
      percentage: 5
    });

    try {
      const result = await analyzeWebsite(
        urlToAnalyze,
        (text, percentage) => {
          setAnalysisProgress({ text, percentage });
        }
      );

      setActiveAudit(result);
      setCurrentUrl(result.url);

      // Add the latest audit to history
      setAnalysesHistory((prev) => {
        const filtered = prev.filter(
          (item) =>
            item.url.toLowerCase() !== result.url.toLowerCase()
        );

        return [result, ...filtered];
      });

      setIsAnalyzing(false);

      setAnalysisProgress({
        text: '',
        percentage: 0
      });

      setActiveTab(targetPage);

      return true;
    } catch (err) {
      setIsAnalyzing(false);

      setAnalysisProgress({
        text: '',
        percentage: 0
      });

      setErrorMessage(
        err.message || 'SEO analysis failed. Please try again.'
      );

      return false;
    }
  };

  // Select an earlier audit from history
  const selectAuditFromHistory = (siteId) => {
    const found = analysesHistory.find(
      (site) => site.id === siteId
    );

    if (found) {
      setActiveAudit(found);
      setCurrentUrl(found.url);
      setActiveTab('report');
    }
  };

  // Mark a recommendation as resolved or unresolved
  const toggleResolvedIssue = (recId) => {
    setResolvedIssues((prev) => {
      const updated = new Set(prev);

      if (updated.has(recId)) {
        updated.delete(recId);
      } else {
        updated.add(recId);
      }

      return updated;
    });
  };

  return (
    <AuditContext.Provider
      value={{
        activeTab,
        setActiveTab,
        currentUrl,
        setCurrentUrl,
        activeAudit,
        setActiveAudit,
        analysesHistory,
        isAnalyzing,
        analysisProgress,
        errorMessage,
        setErrorMessage,
        validateUrl,
        runAnalysis,
        selectAuditFromHistory,
        resolvedIssues,
        toggleResolvedIssue
      }}
    >
      {children}
    </AuditContext.Provider>
  );
}

export function useAudit() {
  const context = useContext(AuditContext);

  if (!context) {
    throw new Error(
      'useAudit must be used within an AuditProvider'
    );
  }

  return context;
}
