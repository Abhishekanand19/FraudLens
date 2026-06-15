import React, { useEffect, useState } from "react";
import { useAlerts } from "../context/AlertsContext";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  TrendingUp,
  AlertTriangle,
  Network,
  DollarSign,
  ArrowUpRight,
  ShieldCheck,
  ChevronRight
} from "lucide-react";

export const Dashboard: React.FC = () => {
  const { alerts } = useAlerts();
  const [metrics, setMetrics] = useState({
    totalVolume: 12480000.0,
    activeAlerts: 4,
    avgRiskScore: 76.5,
    coordinationNetworks: 1
  });

  const trendData = [
    { name: "Jan", val: 32 },
    { name: "Feb", val: 45 },
    { name: "Mar", val: 28 },
    { name: "Apr", val: 56 },
    { name: "May", val: 78 },
    { name: "Jun", val: 89 }
  ];

  useEffect(() => {
    // Dynamically calculate metrics based on Alerts Context
    const active = alerts.filter(a => a.status === "PENDING" || a.status === "IN_INVESTIGATION").length;
    const avgRisk = alerts.length 
      ? Math.round((alerts.reduce((acc, curr) => acc + curr.risk_score, 0) / alerts.length) * 100) 
      : 0;
    
    setMetrics(prev => ({
      ...prev,
      activeAlerts: active,
      avgRiskScore: avgRisk
    }));
  }, [alerts]);

  const criticalAlerts = alerts
    .filter(a => a.severity === "CRITICAL" || a.severity === "HIGH")
    .slice(0, 3);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-8"
    >
      {/* HEADER BANNER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-border/20 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
            Security Intelligence Command
          </h1>
          <p className="mt-1.5 text-xs text-muted-foreground max-w-2xl">
            Real-time transaction tracing, network flow analysis, and high-velocity card testing detection.
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex gap-3 text-xs font-semibold">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-card/60">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-muted-foreground uppercase tracking-wider">Ledger Feed Sync:</span>
            <span className="text-white">Active</span>
          </div>
        </div>
      </div>

      {/* KPI SCORING GRID */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {/* KPI 1 */}
        <motion.div
          variants={itemVariants}
          className="relative rounded-xl border border-border/40 bg-card/50 p-6 shadow-sm overflow-hidden glow-border"
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Scanned Ledger Volume</p>
              <h3 className="mt-2 text-2xl font-bold text-white">${(metrics.totalVolume / 1000000).toFixed(2)}M</h3>
            </div>
            <div className="rounded-lg bg-indigo-950/80 p-2 border border-indigo-500/20 text-indigo-400">
              <DollarSign size={18} />
            </div>
          </div>
          <div className="mt-4 flex items-center text-[10px] text-emerald-400 gap-1">
            <TrendingUp size={12} />
            <span>+12.4% vs previous week</span>
          </div>
        </motion.div>

        {/* KPI 2 */}
        <motion.div
          variants={itemVariants}
          className="relative rounded-xl border border-border/40 bg-card/50 p-6 shadow-sm overflow-hidden glow-border"
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Active Fraud Signals</p>
              <h3 className="mt-2 text-2xl font-bold text-white">{metrics.activeAlerts}</h3>
            </div>
            <div className={`rounded-lg p-2 border ${metrics.activeAlerts > 0 ? "bg-red-950/80 border-red-500/20 text-red-400 animate-pulse" : "bg-card border-border text-muted-foreground"}`}>
              <AlertTriangle size={18} />
            </div>
          </div>
          <div className="mt-4 flex items-center text-[10px] text-red-400 gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-red-400 animate-ping" />
            <span>Needs immediate analyst triage</span>
          </div>
        </motion.div>

        {/* KPI 3 */}
        <motion.div
          variants={itemVariants}
          className="relative rounded-xl border border-border/40 bg-card/50 p-6 shadow-sm overflow-hidden glow-border"
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Average Risk Coefficient</p>
              <h3 className="mt-2 text-2xl font-bold text-white">{metrics.avgRiskScore}%</h3>
            </div>
            <div className="rounded-lg bg-amber-950/80 p-2 border border-amber-500/20 text-amber-400">
              <ShieldCheck size={18} />
            </div>
          </div>
          <div className="mt-4 flex items-center text-[10px] text-amber-400 gap-1">
            <span>High-severity density elevation</span>
          </div>
        </motion.div>

        {/* KPI 4 */}
        <motion.div
          variants={itemVariants}
          className="relative rounded-xl border border-border/40 bg-card/50 p-6 shadow-sm overflow-hidden glow-border"
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Coordinated Cycles</p>
              <h3 className="mt-2 text-2xl font-bold text-white">{metrics.coordinationNetworks}</h3>
            </div>
            <div className="rounded-lg bg-cyan-950/80 p-2 border border-cyan-500/20 text-cyan-400">
              <Network size={18} />
            </div>
          </div>
          <div className="mt-4 flex items-center text-[10px] text-cyan-400 gap-1">
            <span>NetworkX cycle check complete</span>
          </div>
        </motion.div>
      </div>

      {/* CHARTS AND ACTIVITY SECTION */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Risk Trend Bar Graph */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-2 rounded-xl border border-border/40 bg-card/40 p-6 glassmorphism-card"
        >
          <div className="flex justify-between items-center border-b border-border/20 pb-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Threat Volume Trajectory</h3>
            <span className="text-[10px] text-muted-foreground">Historical 6 Months</span>
          </div>
          {/* Simple Animated SVG Bar Chart */}
          <div className="mt-6 flex h-48 items-end gap-4 px-2">
            {trendData.map((item, idx) => (
              <div key={idx} className="flex flex-1 flex-col items-center gap-2 h-full justify-end">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${item.val}%` }}
                  transition={{ duration: 0.8, delay: idx * 0.05, ease: "easeOut" }}
                  className={`w-full rounded-t-sm max-w-[36px] ${
                    item.val > 60 
                      ? "bg-gradient-to-t from-indigo-600 to-red-500 shadow-[0_0_10px_rgba(239,68,68,0.2)]" 
                      : "bg-gradient-to-t from-indigo-900 to-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.15)]"
                  }`}
                />
                <span className="text-[10px] text-muted-foreground">{item.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Severity Allocation Ring (SVG representation) */}
        <motion.div
          variants={itemVariants}
          className="rounded-xl border border-border/40 bg-card/40 p-6 glassmorphism-card"
        >
          <div className="flex justify-between items-center border-b border-border/20 pb-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Risk Density Breakout</h3>
            <span className="text-[10px] text-muted-foreground">By Category</span>
          </div>
          <div className="mt-6 flex flex-col justify-center items-center h-48">
            <div className="relative flex items-center justify-center">
              {/* Circular Gauge Representation */}
              <svg className="w-32 h-32 transform -rotate-90">
                <circle cx="64" cy="64" r="54" strokeWidth="8" stroke="rgba(255,255,255,0.03)" fill="transparent" />
                <circle cx="64" cy="64" r="54" strokeWidth="8" stroke="#EF4444" strokeDasharray="339" strokeDashoffset="250" strokeLinecap="round" fill="transparent" />
                <circle cx="64" cy="64" r="54" strokeWidth="8" stroke="#F97316" strokeDasharray="339" strokeDashoffset="180" strokeLinecap="round" fill="transparent" />
                <circle cx="64" cy="64" r="54" strokeWidth="8" stroke="#6366F1" strokeDasharray="339" strokeDashoffset="60" strokeLinecap="round" fill="transparent" />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-xl font-bold text-white">4</span>
                <span className="text-[9px] uppercase tracking-wider text-muted-foreground">Signals</span>
              </div>
            </div>
            
            {/* Legend */}
            <div className="mt-4 grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-[9px] text-muted-foreground uppercase font-bold">Critical</p>
                <p className="text-xs font-bold text-red-500">25%</p>
              </div>
              <div>
                <p className="text-[9px] text-muted-foreground uppercase font-bold">High</p>
                <p className="text-xs font-bold text-orange-500">50%</p>
              </div>
              <div>
                <p className="text-[9px] text-muted-foreground uppercase font-bold">Medium</p>
                <p className="text-xs font-bold text-indigo-400">25%</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* LATEST SIGNALS TABLE */}
      <motion.div
        variants={itemVariants}
        className="rounded-xl border border-border/40 bg-card/30 p-6 glassmorphism-card overflow-hidden"
      >
        <div className="flex justify-between items-center border-b border-border/20 pb-4 mb-4">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Elevated Fraud Alerts</h3>
            <p className="text-[11px] text-muted-foreground mt-0.5">Top prioritized accounts showing suspicious behavior signatures.</p>
          </div>
          <Link
            to="/alerts"
            className="flex items-center gap-1 text-[11px] font-bold text-indigo-400 hover:text-indigo-300 uppercase tracking-wider transition-colors"
          >
            <span>Triage Center</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border/20 text-[10px] uppercase tracking-wider text-muted-foreground">
                <th className="py-3 px-4">ID</th>
                <th className="py-3 px-4">Target Entity</th>
                <th className="py-3 px-4">Fraud Signature</th>
                <th className="py-3 px-4 text-center">Risk Score</th>
                <th className="py-3 px-4">Monetary Value</th>
                <th className="py-3 px-4">Investigation status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/10 text-xs">
              {criticalAlerts.map((alert) => (
                <tr key={alert.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="py-3.5 px-4 font-mono font-bold text-muted-foreground">{alert.id}</td>
                  <td className="py-3.5 px-4 font-mono text-white">{alert.account_id}</td>
                  <td className="py-3.5 px-4">
                    <div>
                      <span className="font-semibold text-white">{alert.alert_type}</span>
                      <p className="text-[10px] text-muted-foreground truncate max-w-sm mt-0.5">{alert.description}</p>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <span className={`inline-block font-mono font-bold px-2 py-0.5 rounded text-[11px] ${
                      alert.risk_score >= 0.9 
                        ? "bg-red-950/60 text-red-400 border border-red-500/20" 
                        : "bg-amber-950/60 text-amber-400 border border-amber-500/20"
                    }`}>
                      {Math.round(alert.risk_score * 100)}%
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-white">
                    {alert.amount.toLocaleString("en-US", { style: "currency", currency: alert.currency })}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      alert.status === "PENDING"
                        ? "bg-red-950/40 text-red-400 border border-red-500/20 animate-pulse"
                        : "bg-amber-950/40 text-amber-400 border border-amber-500/20"
                    }`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${alert.status === "PENDING" ? "bg-red-400" : "bg-amber-400"}`} />
                      {alert.status.replace("_", " ")}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <Link
                      to="/alerts"
                      onClick={() => {
                        // We would set selected alert state
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-400 hover:text-indigo-300 uppercase tracking-wider group-hover:translate-x-0.5 transition-transform"
                    >
                      <span>Audit</span>
                      <ChevronRight size={12} />
                    </Link>
                  </td>
                </tr>
              ))}
              {criticalAlerts.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-muted-foreground text-xs">
                    No critical risk signals outstanding.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
};
