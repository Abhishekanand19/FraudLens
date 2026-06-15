import { useAlerts, type Alert } from "../context/AlertsContext";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  Clock,
  AlertOctagon,
  CheckCircle,
  EyeOff,
  Building,
  Shield,
  FileText
} from "lucide-react";

export const AlertsCenter: React.FC = () => {
  const {
    filteredAlerts,
    selectedAlert,
    filters,
    isLoading,
    setFilters,
    setSelectedAlert,
    updateAlertStatus
  } = useAlerts();

  const handleStatusChange = (status: Alert["status"]) => {
    if (selectedAlert) {
      updateAlertStatus(selectedAlert.id, status);
    }
  };

  return (
    <div className="flex flex-col h-full space-y-6">
      {/* HEADER */}
      <div className="border-b border-border/20 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-white">Alerts Triage Center</h1>
        <p className="text-xs text-muted-foreground mt-1">
          Perform auditing, assign files, and flag coordinated structured laundering chains.
        </p>
      </div>

      {/* WORKSPACE PANES */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-0 overflow-hidden">
        
        {/* LEFT COLUMN: FILTERS & LIST (5 cols) */}
        <div className="lg:col-span-5 flex flex-col space-y-4 h-full overflow-hidden">
          
          {/* SEARCH & FILTERS CONTROLS */}
          <div className="p-4 rounded-xl border border-border/40 bg-card/40 glassmorphism-card space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search Account ID or Alert Signature..."
                value={filters.search}
                onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                className="w-full rounded-lg border border-border bg-[#0b0f19]/80 py-2 pl-10 pr-4 text-xs text-white placeholder-muted-foreground focus:border-indigo-600 focus:outline-none transition-colors"
              />
            </div>
            
            <div className="flex gap-2 text-xs">
              <div className="flex-1">
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block mb-1">Severity</label>
                <select
                  value={filters.severity}
                  onChange={(e) => setFilters(prev => ({ ...prev, severity: e.target.value }))}
                  className="w-full rounded-lg border border-border bg-[#0b0f19] px-2 py-1.5 text-xs text-white focus:border-indigo-600 focus:outline-none"
                >
                  <option value="ALL">All Severities</option>
                  <option value="CRITICAL">Critical</option>
                  <option value="HIGH">High</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="LOW">Low</option>
                </select>
              </div>

              <div className="flex-1">
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block mb-1">Status</label>
                <select
                  value={filters.status}
                  onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                  className="w-full rounded-lg border border-border bg-[#0b0f19] px-2 py-1.5 text-xs text-white focus:border-indigo-600 focus:outline-none"
                >
                  <option value="ALL">All Statuses</option>
                  <option value="PENDING">Pending</option>
                  <option value="IN_INVESTIGATION">In Investigation</option>
                  <option value="RESOLVED">Resolved</option>
                  <option value="DISMISSED">Dismissed</option>
                </select>
              </div>
            </div>
          </div>

          {/* ALERTS CONTAINER */}
          <div className="flex-1 overflow-y-auto custom-scrollbar space-y-2.5 pr-1">
            {isLoading ? (
              <div className="text-center py-12 text-xs text-muted-foreground">Running validation scan...</div>
            ) : filteredAlerts.length === 0 ? (
              <div className="text-center py-12 text-xs text-muted-foreground rounded-xl border border-dashed border-border p-6 bg-card/25">
                No active threats found matching requirements.
              </div>
            ) : (
              filteredAlerts.map((alert) => {
                const isSelected = selectedAlert?.id === alert.id;
                return (
                  <div
                    key={alert.id}
                    onClick={() => setSelectedAlert(alert)}
                    className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                      isSelected
                        ? "bg-primary/10 border-primary shadow-glowing text-white"
                        : "bg-card/30 border-border/40 hover:bg-card/50 text-muted-foreground hover:text-white"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                            alert.severity === "CRITICAL" ? "bg-red-950/60 text-red-400 border border-red-500/20" :
                            alert.severity === "HIGH" ? "bg-orange-950/60 text-orange-400 border border-orange-500/20" :
                            "bg-amber-950/60 text-amber-400 border border-amber-500/20"
                          }`}>
                            {alert.severity}
                          </span>
                          <span className="text-[10px] font-mono text-muted-foreground">{alert.id}</span>
                        </div>
                        <h4 className="text-xs font-bold text-white mt-1.5">{alert.alert_type}</h4>
                        <p className="text-[10px] text-muted-foreground line-clamp-1">{alert.description}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-bold text-white">
                          {alert.amount.toLocaleString("en-US", { style: "currency", currency: alert.currency, maximumFractionDigits: 0 })}
                        </span>
                        <div className="text-[9px] text-muted-foreground mt-1 flex items-center gap-1 justify-end">
                          <Clock size={10} />
                          <span>{new Date(alert.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: DETAILED INVESTIGATION BOARD (7 cols) */}
        <div className="lg:col-span-7 h-full overflow-y-auto custom-scrollbar pr-1">
          <AnimatePresence mode="wait">
            {selectedAlert ? (
              <motion.div
                key={selectedAlert.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.15 }}
                className="rounded-xl border border-border/40 bg-card/30 p-6 glassmorphism-card space-y-6"
              >
                
                {/* DETAIL HEADER */}
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 border-b border-border/20 pb-5">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        selectedAlert.severity === "CRITICAL" ? "bg-red-950/60 text-red-400 border border-red-500/20" :
                        selectedAlert.severity === "HIGH" ? "bg-orange-950/60 text-orange-400 border border-orange-500/20" :
                        "bg-amber-950/60 text-amber-400 border border-amber-500/20"
                      }`}>
                        {selectedAlert.severity} SEVERITY
                      </span>
                      <span className="text-xs font-mono text-muted-foreground">{selectedAlert.id}</span>
                    </div>
                    <h2 className="text-lg font-bold text-white mt-2">{selectedAlert.alert_type}</h2>
                    <p className="text-xs text-muted-foreground mt-0.5">Primary Target: <span className="text-white font-mono">{selectedAlert.account_id}</span></p>
                  </div>

                  <div className="flex flex-col items-start sm:items-end bg-[#0a0f18]/80 border border-border/50 rounded-xl p-4 min-w-[150px]">
                    <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">Risk Score</span>
                    <span className={`text-2xl font-extrabold font-mono mt-0.5 ${
                      selectedAlert.risk_score >= 0.9 ? "text-red-400 text-glow-red" : "text-amber-400"
                    }`}>
                      {Math.round(selectedAlert.risk_score * 100)}%
                    </span>
                    <span className="text-[10px] text-muted-foreground mt-1">Velocity Coefficient Check</span>
                  </div>
                </div>

                {/* SUMMARY VALUES */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div className="p-3 rounded-lg bg-[#0a0f18]/40 border border-border/20">
                    <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">Alert Trigger Date</p>
                    <p className="text-xs font-semibold text-white mt-1">
                      {new Date(selectedAlert.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-[#0a0f18]/40 border border-border/20">
                    <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">Traced Value</p>
                    <p className="text-xs font-semibold text-white mt-1">
                      {selectedAlert.amount.toLocaleString("en-US", { style: "currency", currency: selectedAlert.currency })}
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-[#0a0f18]/40 border border-border/20 col-span-2 sm:col-span-1">
                    <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">Status</p>
                    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] font-bold mt-1.5 ${
                      selectedAlert.status === "PENDING" ? "bg-red-950/40 text-red-400 border border-red-500/20" :
                      selectedAlert.status === "IN_INVESTIGATION" ? "bg-amber-950/40 text-amber-400 border border-amber-500/20" :
                      "bg-emerald-950/40 text-emerald-400 border border-emerald-500/20"
                    }`}>
                      <span className={`h-1 w-1 rounded-full ${
                        selectedAlert.status === "PENDING" ? "bg-red-400" :
                        selectedAlert.status === "IN_INVESTIGATION" ? "bg-amber-400" :
                        "bg-emerald-400"
                      }`} />
                      {selectedAlert.status.replace("_", " ")}
                    </span>
                  </div>
                </div>

                {/* SIGNATURE DESCRIPTION */}
                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">Signature Rationale</h3>
                  <p className="text-xs leading-relaxed text-muted-foreground bg-[#0a0f18]/20 border border-border/20 rounded-lg p-4">
                    {selectedAlert.description}
                  </p>
                </div>

                {/* MOCK ASSOCIATED NODES */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">Linked Entity Map</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-[#0a0f18]/40 border border-border/20">
                      <div className="flex items-center gap-2">
                        <Shield className="h-4 w-4 text-indigo-400" />
                        <span className="font-mono">dev_8820</span>
                      </div>
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-950/40 text-amber-400 border border-amber-500/10">Device Link</span>
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-lg bg-[#0a0f18]/40 border border-border/20">
                      <div className="flex items-center gap-2">
                        <Building className="h-4 w-4 text-cyan-400" />
                        <span className="font-mono">ip_182_9</span>
                      </div>
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-red-950/40 text-red-400 border border-red-500/10">VPN Link</span>
                    </div>
                  </div>
                </div>

                {/* TRIAGE CONTROLS */}
                <div className="border-t border-border/20 pt-5 space-y-4">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">Analyst Actions</h3>
                  <div className="flex flex-wrap gap-3">
                    {selectedAlert.status === "PENDING" && (
                      <button
                        onClick={() => handleStatusChange("IN_INVESTIGATION")}
                        className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white px-4 py-2 shadow transition-colors"
                      >
                        <Clock size={14} />
                        <span>Begin Investigation</span>
                      </button>
                    )}
                    {selectedAlert.status === "IN_INVESTIGATION" && (
                      <>
                        <button
                          onClick={() => handleStatusChange("RESOLVED")}
                          className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white px-4 py-2 shadow transition-colors"
                        >
                          <CheckCircle size={14} />
                          <span>Approve & Resolve</span>
                        </button>
                        <button
                          onClick={() => handleStatusChange("DISMISSED")}
                          className="inline-flex items-center gap-2 rounded-lg border border-border hover:bg-white/5 text-xs font-bold text-muted-foreground hover:text-white px-4 py-2 transition-colors"
                        >
                          <EyeOff size={14} />
                          <span>Dismiss False Alert</span>
                        </button>
                      </>
                    )}
                    <button className="inline-flex items-center gap-2 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-950/20 text-xs font-bold px-4 py-2 transition-colors ml-auto">
                      <SlidersHorizontal size={14} />
                      <span>Escalate File</span>
                    </button>
                  </div>
                </div>

                {/* AUDIT LOG TRAIL */}
                <div className="border-t border-border/20 pt-5 space-y-3">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <FileText size={14} className="text-muted-foreground" />
                    <span>Audit Log Trail</span>
                  </h3>
                  <div className="space-y-3 text-xs pl-2 border-l border-border/40">
                    <div className="relative pl-4">
                      <span className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full bg-indigo-600 border border-background" />
                      <p className="text-white font-medium">Alert initialized by ledger scanner.</p>
                      <p className="text-[10px] text-muted-foreground mt-0.5">{new Date(selectedAlert.created_at).toLocaleString()}</p>
                    </div>
                    {selectedAlert.status !== "PENDING" && (
                      <div className="relative pl-4">
                        <span className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full bg-amber-600 border border-background" />
                        <p className="text-white font-medium">Status shifted to [IN INVESTIGATION].</p>
                        <p className="text-[10px] text-muted-foreground mt-0.5">Assigned to Sarah Jenkins (Analyst Officer)</p>
                      </div>
                    )}
                  </div>
                </div>

              </motion.div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 border border-dashed border-border/40 rounded-xl bg-card/10">
                <AlertOctagon size={48} className="text-muted-foreground mb-4 opacity-50" />
                <h3 className="text-white font-bold">No Alert Selected</h3>
                <p className="text-xs text-muted-foreground max-w-xs mt-1">
                  Choose a high-risk signature from the alert triaging feed to inspect connected nodes, trace funds, and log actions.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};
