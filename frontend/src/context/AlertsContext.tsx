import React, { createContext, useContext, useState, useEffect } from "react";

export interface Alert {
  id: string;
  account_id: string;
  risk_score: float;
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  alert_type: string;
  description: string;
  status: "PENDING" | "IN_INVESTIGATION" | "RESOLVED" | "DISMISSED";
  created_at: string;
  amount: number;
  currency: string;
}

type float = number; // support type definition

interface AlertsContextType {
  alerts: Alert[];
  filteredAlerts: Alert[];
  selectedAlert: Alert | null;
  filters: {
    severity: string;
    status: string;
    search: string;
  };
  isLoading: boolean;
  setFilters: React.Dispatch<React.SetStateAction<{ severity: string; status: string; search: string }>>;
  setSelectedAlert: (alert: Alert | null) => void;
  updateAlertStatus: (id: string, status: Alert["status"]) => Promise<void>;
  refreshAlerts: () => Promise<void>;
}

const AlertsContext = createContext<AlertsContextType | undefined>(undefined);

const LOCAL_MOCK_ALERTS: Alert[] = [
  {
    id: "alt_8892",
    account_id: "acc_9918",
    risk_score: 0.94,
    severity: "CRITICAL",
    alert_type: "Structured Transfer Ring",
    description: "Coordinated sequence of sub-limit transfers detected across 5 accounts targeting a high-risk offshore corridor.",
    status: "PENDING",
    created_at: new Date(Date.now() - 3600000).toISOString(),
    amount: 485000.00,
    currency: "USD"
  },
  {
    id: "alt_8893",
    account_id: "acc_3482",
    risk_score: 0.81,
    severity: "HIGH",
    alert_type: "Rapid Exfiltration",
    description: "Unexpected multi-channel withdrawals within 3 minutes of a primary mobile device change.",
    status: "IN_INVESTIGATION",
    created_at: new Date(Date.now() - 7200000).toISOString(),
    amount: 95000.00,
    currency: "EUR"
  },
  {
    id: "alt_8894",
    account_id: "acc_1109",
    risk_score: 0.56,
    severity: "MEDIUM",
    alert_type: "Velocity Check Breach",
    description: "High frequency of micropayments to newly registered merchant accounts, resembling a card testing scheme.",
    status: "PENDING",
    created_at: new Date(Date.now() - 10800000).toISOString(),
    amount: 1240.50,
    currency: "USD"
  },
  {
    id: "alt_8895",
    account_id: "acc_2291",
    risk_score: 0.72,
    severity: "HIGH",
    alert_type: "Geographic Anomaly",
    description: "ATM withdrawal in Singapore followed by online commerce purchase in Lagos within 15 minutes.",
    status: "RESOLVED",
    created_at: new Date(Date.now() - 86400000).toISOString(),
    amount: 12800.00,
    currency: "SGD"
  }
];

export const AlertsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [alerts, setAlerts] = useState<Alert[]>(LOCAL_MOCK_ALERTS);
  const [filteredAlerts, setFilteredAlerts] = useState<Alert[]>(LOCAL_MOCK_ALERTS);
  const [selectedAlert, setSelectedAlertState] = useState<Alert | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [filters, setFilters] = useState({
    severity: "ALL",
    status: "ALL",
    search: ""
  });

  const setSelectedAlert = (alert: Alert | null) => {
    setSelectedAlertState(alert);
  };

  const refreshAlerts = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("http://localhost:8000/api/v1/alerts/");
      if (res.ok) {
        const data = await res.json();
        setAlerts(data);
      }
    } catch (err) {
      console.warn("Backend API not reachable. Using fallback local state.", err);
      // Fallback is already loaded in state
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshAlerts();
  }, []);

  // Filter computation
  useEffect(() => {
    let result = [...alerts];
    
    if (filters.severity !== "ALL") {
      result = result.filter(a => a.severity === filters.severity);
    }
    
    if (filters.status !== "ALL") {
      result = result.filter(a => a.status === filters.status);
    }
    
    if (filters.search.trim() !== "") {
      const q = filters.search.toLowerCase();
      result = result.filter(
        a => a.id.toLowerCase().includes(q) || 
             a.account_id.toLowerCase().includes(q) || 
             a.alert_type.toLowerCase().includes(q) ||
             a.description.toLowerCase().includes(q)
      );
    }
    
    setFilteredAlerts(result);
  }, [alerts, filters]);

  const updateAlertStatus = async (id: string, status: Alert["status"]) => {
    try {
      const res = await fetch(`http://localhost:8000/api/v1/alerts/${id}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        const updated = await res.json();
        setAlerts(prev => prev.map(a => a.id === id ? updated : a));
        if (selectedAlert?.id === id) {
          setSelectedAlertState(updated);
        }
      } else {
        throw new Error("Failed response from server");
      }
    } catch (err) {
      console.warn("Backend API status update failed. Emulating locally.", err);
      // Emulate update locally
      setAlerts(prev => prev.map(a => {
        if (a.id === id) {
          const updated = { ...a, status };
          if (selectedAlert?.id === id) {
            setSelectedAlertState(updated);
          }
          return updated;
        }
        return a;
      }));
    }
  };

  return (
    <AlertsContext.Provider
      value={{
        alerts,
        filteredAlerts,
        selectedAlert,
        filters,
        isLoading,
        setFilters,
        setSelectedAlert,
        updateAlertStatus,
        refreshAlerts
      }}
    >
      {children}
    </AlertsContext.Provider>
  );
};

export const useAlerts = () => {
  const context = useContext(AlertsContext);
  if (context === undefined) {
    throw new Error("useAlerts must be used within an AlertsProvider");
  }
  return context;
};
