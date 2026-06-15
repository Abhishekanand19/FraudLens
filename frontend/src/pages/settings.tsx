import React, { useState } from "react";
import {
  Sliders,
  Database,
  Users,
  Save,
  Server
} from "lucide-react";

export const Settings: React.FC = () => {
  const [criticalThreshold, setCriticalThreshold] = useState(85);
  const [highThreshold, setHighThreshold] = useState(70);
  const dbStatus = "CONNECTED";
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert("System thresholds updated successfully.");
    }, 1000);
  };

  return (
    <div className="flex flex-col h-full space-y-6">
      {/* HEADER */}
      <div className="border-b border-border/20 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-white">System Config</h1>
        <p className="text-xs text-muted-foreground mt-1">
          Configure risk parameters, database connection details, and auditing nodes.
        </p>
      </div>

      {/* SETTINGS PANELS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* PANEL 1: RISK CONTROLS */}
        <div className="rounded-xl border border-border/40 bg-card/45 p-6 glassmorphism-card space-y-5">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
            <Sliders size={16} className="text-indigo-400" />
            <span>Telemetry Scoring Thresholds</span>
          </h3>
          <p className="text-xs text-muted-foreground">
            Adjust the risk limits where system triggers alerting logs.
          </p>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-white font-medium">Critical Fraud Severity</span>
                <span className="font-bold text-red-400">{criticalThreshold}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="95"
                value={criticalThreshold}
                onChange={(e) => setCriticalThreshold(Number(e.target.value))}
                className="w-full h-1 bg-border rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>

            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-white font-medium">High Fraud Severity</span>
                <span className="font-bold text-orange-400">{highThreshold}%</span>
              </div>
              <input
                type="range"
                min="30"
                max="80"
                value={highThreshold}
                onChange={(e) => setHighThreshold(Number(e.target.value))}
                className="w-full h-1 bg-border rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>
          </div>

          <div className="border-t border-border/20 pt-4 mt-6">
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-xs font-bold text-white px-4 py-2 shadow transition-colors"
            >
              <Save size={14} />
              <span>{isSaving ? "Syncing..." : "Commit Thresholds"}</span>
            </button>
          </div>
        </div>

        {/* PANEL 2: SYSTEM INTEGRATION */}
        <div className="rounded-xl border border-border/40 bg-card/45 p-6 glassmorphism-card space-y-5">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
            <Database size={16} className="text-cyan-400" />
            <span>Database Connection Settings</span>
          </h3>
          <p className="text-xs text-muted-foreground">
            FastAPI link status with database pooling variables.
          </p>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center p-3 rounded-lg bg-[#0a0f18]/40 border border-border/20">
              <div className="flex items-center gap-2">
                <Server size={14} className="text-muted-foreground" />
                <span className="font-medium text-white">PostgreSQL Node</span>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {dbStatus}
              </span>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block">Database Connection URL</label>
              <input
                type="text"
                readOnly
                value="postgresql://postgres:***@localhost:5432/fraudlens"
                className="w-full rounded-lg border border-border bg-[#0b0f19] py-2 px-3 text-xs text-muted-foreground font-mono focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* PANEL 3: USER ROLES MANAGEMENT */}
        <div className="rounded-xl border border-border/40 bg-card/45 p-6 glassmorphism-card space-y-5 md:col-span-2">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
            <Users size={16} className="text-indigo-400" />
            <span>Active Analyst Registry</span>
          </h3>
          <p className="text-xs text-muted-foreground">
            Current system administrators and auditing credentials.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border/20 text-[10px] uppercase tracking-wider text-muted-foreground">
                  <th className="py-2.5 px-3">Name</th>
                  <th className="py-2.5 px-3">Email Address</th>
                  <th className="py-2.5 px-3">Role Authority</th>
                  <th className="py-2.5 px-3">Sync Status</th>
                </tr>
              </thead>
              <tbody className="text-xs text-muted-foreground divide-y divide-border/10">
                <tr className="hover:bg-white/[0.01]">
                  <td className="py-3 px-3 text-white font-medium">Sarah Jenkins</td>
                  <td className="py-3 px-3 font-mono">analyst@nationalbank.com</td>
                  <td className="py-3 px-3">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-950/60 text-indigo-400 border border-indigo-500/10 uppercase">
                      Analyst Officer
                    </span>
                  </td>
                  <td className="py-3 px-3 text-emerald-400 font-semibold">Active Session</td>
                </tr>
                <tr className="hover:bg-white/[0.01]">
                  <td className="py-3 px-3 text-white font-medium">Marc Alvarez</td>
                  <td className="py-3 px-3 font-mono">admin@nationalbank.com</td>
                  <td className="py-3 px-3">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-950/60 text-cyan-400 border border-cyan-500/10 uppercase">
                      Administrator
                    </span>
                  </td>
                  <td className="py-3 px-3">Idle</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};
