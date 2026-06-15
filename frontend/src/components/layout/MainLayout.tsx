import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useAlerts } from "../../context/AlertsContext";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  AlertOctagon,
  Network,
  Settings as SettingsIcon,
  LogOut,
  Menu,
  ChevronLeft,
  ChevronRight,
  Search,
  Bell,
  User,
  Shield,
  Activity,
  UserCheck
} from "lucide-react";

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const { alerts } = useAlerts();
  const location = useLocation();
  const navigate = useNavigate();
  
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const pendingAlerts = alerts.filter(a => a.status === "PENDING");
  const criticalCount = pendingAlerts.filter(a => a.severity === "CRITICAL").length;

  const navigationItems = [
    { name: "Executive Summary", path: "/", icon: LayoutDashboard },
    { name: "Alerts Center", path: "/alerts", icon: AlertOctagon, badge: pendingAlerts.length },
    { name: "Network Graph", path: "/graph", icon: Network },
    { name: "System Config", path: "/settings", icon: SettingsIcon },
  ];

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background text-foreground">
      {/* BACKGROUND EFFECTS */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-500/5 blur-[120px]" />
      </div>

      {/* MOBILE DRAWERS OVERLAY */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 z-40 bg-black md:hidden"
          />
        )}
      </AnimatePresence>

      {/* SIDEBAR NAVIGATION (Desktop & Mobile) */}
      <motion.aside
        animate={{ width: isSidebarCollapsed ? 80 : 280 }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
        className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-border/40 bg-[#070b13]/90 backdrop-blur-xl md:static ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        } h-full`}
      >
        {/* LOGO AREA */}
        <div className="flex h-16 items-center justify-between px-6 border-b border-border/20">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 shadow-[0_0_15px_rgba(99,102,241,0.5)]">
              <Shield className="h-5 w-5 text-white" />
            </div>
            {!isSidebarCollapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-lg font-bold tracking-wider text-white bg-clip-text"
              >
                FRAUD<span className="text-indigo-400 font-extrabold">LENS</span>
              </motion.span>
            )}
          </div>
          {/* Collapse Trigger (Desktop) */}
          <button
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="hidden md:flex h-6 w-6 items-center justify-center rounded-md border border-border/60 bg-[#0a0f18] text-muted-foreground hover:text-white"
          >
            {isSidebarCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>
        </div>

        {/* NAVIGATION LINKS */}
        <nav className="flex-1 space-y-1.5 px-3 py-6 overflow-y-auto custom-scrollbar">
          {navigationItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 group relative ${
                  isActive
                    ? "bg-primary/10 text-white border-l-2 border-primary glow-border"
                    : "text-muted-foreground hover:bg-white/5 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`h-5 w-5 ${isActive ? "text-primary" : "text-muted-foreground group-hover:text-white"}`} />
                  {!isSidebarCollapsed && <span>{item.name}</span>}
                </div>
                {!isSidebarCollapsed && item.badge && item.badge > 0 && (
                  <span className="flex h-5 items-center justify-center rounded-full bg-indigo-600 px-2 text-[10px] font-bold text-white">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* SYSTEM STATUS CARD */}
        {!isSidebarCollapsed && (
          <div className="mx-4 my-4 rounded-xl border border-border/30 bg-[#0e1626]/40 p-4">
            <div className="flex items-center gap-2.5">
              <Activity className="h-4 w-4 text-emerald-400 animate-pulse" />
              <span className="text-[11px] font-semibold tracking-wider text-emerald-400 uppercase">Core Shield Active</span>
            </div>
            <p className="mt-1 text-[10px] text-muted-foreground">Network nodes are synced. Analyzing bank ledger streams.</p>
          </div>
        )}

        {/* USER PROFILE & LOGOUT */}
        <div className="border-t border-border/20 p-4 bg-[#05080e]/40">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-950 border border-indigo-600 text-indigo-400">
                <User size={18} />
              </div>
              {!isSidebarCollapsed && (
                <div className="max-w-[140px] truncate">
                  <p className="text-xs font-semibold text-white truncate">{user?.name || "Analyst"}</p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{user?.role || "analyst"}</p>
                </div>
              )}
            </div>
            {!isSidebarCollapsed && (
              <button
                onClick={handleLogout}
                className="rounded-lg p-1.5 text-muted-foreground hover:bg-white/5 hover:text-destructive transition-colors"
                title="Sign Out"
              >
                <LogOut size={16} />
              </button>
            )}
          </div>
        </div>
      </motion.aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex flex-1 flex-col overflow-hidden z-10">
        {/* TOPBAR */}
        <header className="flex h-16 items-center justify-between border-b border-border/40 bg-[#070b13]/60 backdrop-blur-md px-6">
          <div className="flex items-center gap-4">
            {/* Hamburger (Mobile) */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex md:hidden p-1.5 rounded-lg border border-border text-muted-foreground hover:text-white"
            >
              <Menu size={20} />
            </button>

            {/* Topbar Search */}
            <div className="relative hidden sm:block w-72 md:w-96">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search ledger entities, addresses, alerts..."
                className="w-full rounded-lg border border-border/60 bg-[#0b0f19]/80 py-2 pl-10 pr-4 text-xs text-white placeholder-muted-foreground focus:border-indigo-600 focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Alerts Feed */}
            {criticalCount > 0 && (
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/40 border border-red-500/20 text-red-400 animate-pulse">
                <Shield size={12} className="text-red-400" />
                <span className="text-[10px] font-bold tracking-wider uppercase">{criticalCount} Critical Event{criticalCount > 1 ? "s" : ""}</span>
              </div>
            )}

            {/* Notification Badge */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="rounded-lg border border-border/60 bg-[#0b0f19] p-2 text-muted-foreground hover:text-white transition-colors"
              >
                <Bell size={16} />
                {pendingAlerts.length > 0 && (
                  <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500" />
                )}
              </button>

              {/* Notification Overlay dropdown */}
              <AnimatePresence>
                {showNotifications && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setShowNotifications(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-80 rounded-lg border border-border bg-[#0f1626] p-4 shadow-xl z-20"
                    >
                      <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground border-b border-border/40 pb-2">
                        Active Indicators ({pendingAlerts.length})
                      </h4>
                      <div className="mt-2 space-y-2 max-h-60 overflow-y-auto custom-scrollbar">
                        {pendingAlerts.slice(0, 4).map((alert) => (
                          <div
                            key={alert.id}
                            onClick={() => {
                              setShowNotifications(false);
                              navigate("/alerts");
                            }}
                            className="p-2 rounded hover:bg-white/5 cursor-pointer border-l-2 border-red-500 transition-colors"
                          >
                            <div className="flex justify-between items-center">
                              <span className="text-[10px] font-bold text-red-400">{alert.severity}</span>
                              <span className="text-[9px] text-muted-foreground">{alert.id}</span>
                            </div>
                            <p className="text-xs text-white truncate font-medium mt-0.5">{alert.alert_type}</p>
                            <p className="text-[10px] text-muted-foreground truncate">{alert.description}</p>
                          </div>
                        ))}
                        {pendingAlerts.length === 0 && (
                          <div className="py-4 text-center text-xs text-muted-foreground">No active threat alerts.</div>
                        )}
                      </div>
                      {pendingAlerts.length > 0 && (
                        <button
                          onClick={() => {
                            setShowNotifications(false);
                            navigate("/alerts");
                          }}
                          className="mt-3 w-full text-center text-[10px] font-bold text-indigo-400 uppercase tracking-wider hover:text-indigo-300"
                        >
                          View all alerts
                        </button>
                      )}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Quick Status Pill */}
            <div className="flex items-center gap-2 rounded-full border border-border/80 bg-[#0b0f19] px-3 py-1.5">
              <UserCheck size={14} className="text-indigo-400" />
              <span className="text-[10px] font-bold text-white uppercase tracking-wider hidden md:inline">Secure Gateway</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </div>
          </div>
        </header>

        {/* CONTENT PANES CONTAINER */}
        <main className="flex-1 overflow-y-auto p-6 custom-scrollbar relative bg-transparent">
          {children}
        </main>
      </div>
    </div>
  );
};
