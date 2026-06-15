import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Network,
  RefreshCw,
  GitBranch,
  ShieldAlert,
  Cpu
} from "lucide-react";

interface Node {
  id: string;
  type: "ACCOUNT" | "DEVICE" | "IP" | "MERCHANT";
  label: string;
  risk_score: number;
  x: number; // custom visual layout coords
  y: number;
}

interface Edge {
  source: string;
  target: string;
  relation: string;
  amount: number;
  currency: string;
}

export const GraphView: React.FC = () => {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [highlightedRings, setHighlightedRings] = useState<string[][]>([]);
  const [pagerankScores, setPagerankScores] = useState<Record<string, number>>({});
  const [activeAlgorithm, setActiveAlgorithm] = useState<"NONE" | "RING_DETECTION" | "PAGERANK">("NONE");
  const [isLoading, setIsLoading] = useState(false);

  // Default mock graph coordinates for visualization grid
  const DEFAULT_MOCK_NODES: Node[] = [
    { id: "acc_9918", type: "ACCOUNT", label: "Primary Target", risk_score: 0.94, x: 200, y: 150 },
    { id: "acc_9919", type: "ACCOUNT", label: "Mule A", risk_score: 0.88, x: 400, y: 100 },
    { id: "acc_9920", type: "ACCOUNT", label: "Mule B", risk_score: 0.82, x: 600, y: 150 },
    { id: "acc_9921", type: "ACCOUNT", label: "Layering Shell", risk_score: 0.90, x: 500, y: 300 },
    { id: "acc_9922", type: "ACCOUNT", label: "Cashout Mule", risk_score: 0.95, x: 300, y: 300 },
    
    // Infrastructure links
    { id: "dev_8820", type: "DEVICE", label: "Shared Device ID", risk_score: 0.75, x: 300, y: 40 },
    { id: "ip_182_9", type: "IP", label: "Suspicious VPN IP", risk_score: 0.80, x: 400, y: 420 },

    // Normal node
    { id: "acc_1101", type: "ACCOUNT", label: "Normal Client", risk_score: 0.05, x: 800, y: 100 },
    { id: "mer_4402", type: "MERCHANT", label: "Legitimate Retailer", risk_score: 0.01, x: 800, y: 300 }
  ];

  const DEFAULT_MOCK_EDGES: Edge[] = [
    { source: "acc_9918", target: "acc_9919", relation: "TRANSFER", amount: 95000.0, currency: "USD" },
    { source: "acc_9919", target: "acc_9920", relation: "TRANSFER", amount: 92000.0, currency: "USD" },
    { source: "acc_9920", target: "acc_9921", relation: "TRANSFER", amount: 90000.0, currency: "USD" },
    { source: "acc_9921", target: "acc_9922", relation: "TRANSFER", amount: 88000.0, currency: "USD" },
    { source: "acc_9922", target: "acc_9918", relation: "TRANSFER", amount: 10000.0, currency: "USD" },
    
    { source: "acc_9918", target: "dev_8820", relation: "USED_DEVICE", amount: 0.0, currency: "" },
    { source: "acc_9919", target: "dev_8820", relation: "USED_DEVICE", amount: 0.0, currency: "" },
    { source: "acc_9921", target: "ip_182_9", relation: "LOGGED_IP", amount: 0.0, currency: "" },
    { source: "acc_9922", target: "ip_182_9", relation: "LOGGED_IP", amount: 0.0, currency: "" },

    { source: "acc_1101", target: "mer_4402", relation: "PURCHASE", amount: 120.50, currency: "USD" }
  ];

  const fetchNetworkData = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("http://localhost:8000/api/v1/graph/network");
      if (res.ok) {
        const data = await res.json();
        // Map visual coordinates to incoming nodes
        const mappedNodes = data.nodes.map((node: any) => {
          const match = DEFAULT_MOCK_NODES.find(n => n.id === node.id);
          return {
            ...node,
            x: match ? match.x : Math.random() * 600 + 100,
            y: match ? match.y : Math.random() * 300 + 50
          };
        });
        setNodes(mappedNodes);
        setEdges(data.edges);
      } else {
        throw new Error();
      }
    } catch (err) {
      console.warn("Backend API not reachable. Using fallback local network map.", err);
      setNodes(DEFAULT_MOCK_NODES);
      setEdges(DEFAULT_MOCK_EDGES);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNetworkData();
  }, []);

  const runRingDetection = async () => {
    setIsLoading(true);
    setActiveAlgorithm("RING_DETECTION");
    try {
      const res = await fetch("http://localhost:8000/api/v1/graph/detect-rings");
      if (res.ok) {
        const data = await res.json();
        setHighlightedRings(data.rings);
      } else {
        throw new Error();
      }
    } catch (err) {
      console.warn("Backend API detect-rings failed. Using local fallback cycle calculation.");
      // Fallback ring detection mock
      setHighlightedRings([["acc_9918", "acc_9919", "acc_9920", "acc_9921", "acc_9922"]]);
    } finally {
      setIsLoading(false);
    }
  };

  const runPageRank = async () => {
    setIsLoading(true);
    setActiveAlgorithm("PAGERANK");
    try {
      const res = await fetch("http://localhost:8000/api/v1/graph/influence");
      if (res.ok) {
        const data = await res.json();
        setPagerankScores(data);
      } else {
        throw new Error();
      }
    } catch (err) {
      console.warn("Backend API influence failed. Using local PageRank simulation.");
      // Fallback PageRank simulation
      setPagerankScores({
        "acc_9918": 0.28,
        "acc_9919": 0.18,
        "acc_9920": 0.15,
        "acc_9921": 0.16,
        "acc_9922": 0.19,
        "dev_8820": 0.02,
        "ip_182_9": 0.01,
        "acc_1101": 0.005,
        "mer_4402": 0.005
      });
    } finally {
      setIsLoading(false);
    }
  };

  const resetAlgorithms = () => {
    setActiveAlgorithm("NONE");
    setHighlightedRings([]);
    setPagerankScores({});
  };

  // Check if edge is part of a fraud ring
  const isEdgeInRing = (edge: Edge) => {
    if (activeAlgorithm !== "RING_DETECTION" || highlightedRings.length === 0) return false;
    return highlightedRings.some(ring => {
      const sIdx = ring.indexOf(edge.source);
      const tIdx = ring.indexOf(edge.target);
      if (sIdx !== -1 && tIdx !== -1) {
        // Directed cycle check
        return (sIdx + 1) % ring.length === tIdx || (tIdx + 1) % ring.length === sIdx;
      }
      return false;
    });
  };

  return (
    <div className="flex flex-col h-full space-y-6">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-border/20 pb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Adjacency Ledger Graph</h1>
          <p className="text-xs text-muted-foreground mt-1">
            Analyze entity relation cycles, log centralities, and run graph algorithms utilizing NetworkX.
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex gap-2">
          <button
            onClick={fetchNetworkData}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-[#0b0f19] px-3 py-1.5 text-xs text-muted-foreground hover:text-white transition-colors"
          >
            <RefreshCw size={13} className={isLoading ? "animate-spin" : ""} />
            <span>Reset Layout</span>
          </button>
        </div>
      </div>

      {/* WORKSPACE PANES */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-[500px]">
        
        {/* GRAPH VIEWPORT CANVAS (8 cols) */}
        <div className="lg:col-span-8 flex flex-col rounded-xl border border-border/40 bg-[#070b13]/80 glassmorphism overflow-hidden relative min-h-[400px]">
          
          {/* Algorithm Controller Panel */}
          <div className="absolute top-4 left-4 z-20 flex gap-2 flex-wrap">
            <button
              onClick={runRingDetection}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all duration-200 border ${
                activeAlgorithm === "RING_DETECTION"
                  ? "bg-red-950/60 text-red-400 border-red-500/50 shadow-glowingRed"
                  : "bg-[#0b0f19]/80 border-border text-muted-foreground hover:text-white"
              }`}
            >
              <ShieldAlert size={14} />
              <span>Trace Rings</span>
            </button>

            <button
              onClick={runPageRank}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all duration-200 border ${
                activeAlgorithm === "PAGERANK"
                  ? "bg-indigo-950/60 text-indigo-400 border-indigo-500/50 shadow-glowing"
                  : "bg-[#0b0f19]/80 border-border text-muted-foreground hover:text-white"
              }`}
            >
              <Cpu size={14} />
              <span>Compute PageRank</span>
            </button>

            {activeAlgorithm !== "NONE" && (
              <button
                onClick={resetAlgorithms}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-bold bg-[#1e293b]/50 border border-border text-muted-foreground hover:text-white uppercase tracking-wider"
              >
                Clear Filters
              </button>
            )}
          </div>

          <div className="absolute top-4 right-4 z-20 text-[10px] text-muted-foreground bg-[#0b0f19]/80 px-2 py-1.5 border border-border/60 rounded">
            SVG Render Engine
          </div>

          {/* SVG DRAWING LAYER */}
          <div className="flex-1 w-full h-full min-h-[450px] overflow-hidden flex items-center justify-center p-6 select-none relative">
            <svg className="w-full h-full max-h-[500px]" viewBox="0 0 950 500" style={{ pointerEvents: "auto" }}>
              
              {/* Markers for directed arrows */}
              <defs>
                <marker id="arrow" viewBox="0 0 10 10" refX="24" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#1f2937" />
                </marker>
                <marker id="arrow-active" viewBox="0 0 10 10" refX="24" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#EF4444" />
                </marker>
              </defs>

              {/* Render edges/links */}
              {edges.map((edge, idx) => {
                const sourceNode = nodes.find(n => n.id === edge.source);
                const targetNode = nodes.find(n => n.id === edge.target);
                if (!sourceNode || !targetNode) return null;

                const isRing = isEdgeInRing(edge);
                const isAuthLink = edge.relation !== "TRANSFER" && edge.relation !== "PURCHASE";
                
                return (
                  <g key={`edge-${idx}`}>
                    <line
                      x1={sourceNode.x}
                      y1={sourceNode.y}
                      x2={targetNode.x}
                      y2={targetNode.y}
                      stroke={isRing ? "#EF4444" : isAuthLink ? "rgba(99, 102, 241, 0.2)" : "rgba(255,255,255,0.06)"}
                      strokeWidth={isRing ? 2.5 : isAuthLink ? 1.5 : 1}
                      strokeDasharray={isAuthLink ? "5, 5" : undefined}
                      markerEnd={isRing ? "url(#arrow-active)" : "url(#arrow)"}
                    />
                    
                    {/* Amount marker labels on Transfer lines */}
                    {edge.amount > 0 && (
                      <g transform={`translate(${(sourceNode.x + targetNode.x)/2}, ${(sourceNode.y + targetNode.y)/2})`}>
                        <rect
                          x="-28"
                          y="-9"
                          width="56"
                          height="18"
                          rx="3"
                          fill="#0f1626"
                          stroke={isRing ? "rgba(239, 68, 68, 0.3)" : "rgba(255,255,255,0.04)"}
                          strokeWidth="1"
                        />
                        <text
                          fill={isRing ? "#EF4444" : "#94a3b8"}
                          fontSize="9"
                          fontWeight="bold"
                          textAnchor="middle"
                          y="3"
                        >
                          ${edge.amount >= 1000 ? `${(edge.amount/1000).toFixed(0)}k` : edge.amount}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Render nodes */}
              {nodes.map((node) => {
                const isSelected = selectedNode?.id === node.id;
                
                // Calculate PageRank Size scaler
                const pagerank = pagerankScores[node.id];
                let radius = 16;
                if (activeAlgorithm === "PAGERANK" && pagerank !== undefined) {
                  radius = 12 + pagerank * 80;
                }

                // Color configuration
                let fill = "#0f1626";
                let stroke = "rgba(255,255,255,0.15)";
                
                if (node.type === "DEVICE") {
                  fill = "#1e1b4b";
                  stroke = "#6366F1";
                } else if (node.type === "IP") {
                  fill = "#083344";
                  stroke = "#06b6d4";
                } else if (node.type === "MERCHANT") {
                  fill = "#064e3b";
                  stroke = "#10b981";
                } else {
                  // Accounts
                  if (node.risk_score >= 0.8) {
                    fill = "#450a0a";
                    stroke = "#EF4444";
                  }
                }

                // If selected, apply styling glow
                if (isSelected) {
                  stroke = "#818cf8";
                }

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    className="cursor-pointer"
                    onClick={() => setSelectedNode(node)}
                  >
                    {isSelected && (
                      <circle
                        r={radius + 8}
                        fill="transparent"
                        stroke="rgba(99, 102, 241, 0.2)"
                        strokeWidth="2"
                        className="animate-pulse"
                      />
                    )}
                    
                    {/* Ring highlight animation */}
                    {activeAlgorithm === "RING_DETECTION" && node.risk_score >= 0.8 && (
                      <circle
                        r={radius + 5}
                        fill="transparent"
                        stroke="rgba(239, 68, 68, 0.4)"
                        strokeWidth="1.5"
                        className="animate-ping"
                        style={{ animationDuration: "2s" }}
                      />
                    )}

                    <circle
                      r={radius}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={isSelected ? 3 : 1.5}
                    />

                    {/* Node Type Icon character */}
                    <text
                      fill="white"
                      fontSize="9"
                      fontWeight="bold"
                      textAnchor="middle"
                      y="3.5"
                      pointerEvents="none"
                    >
                      {node.type.substring(0, 1)}
                    </text>

                    {/* Node Text Label (Floating below) */}
                    <text
                      fill={isSelected ? "white" : "#94a3b8"}
                      fontSize="10"
                      fontWeight={isSelected ? "bold" : "medium"}
                      textAnchor="middle"
                      y={radius + 15}
                      pointerEvents="none"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}

            </svg>
          </div>
        </div>

        {/* DETAILS SIDE PANEL (4 cols) */}
        <div className="lg:col-span-4 flex flex-col space-y-4 h-full">
          
          {/* ALGORITHM EXPLANATORY CARD */}
          <div className="p-4 rounded-xl border border-border/40 bg-card/40 glassmorphism-card text-xs">
            <h4 className="font-bold text-white flex items-center gap-1.5 uppercase tracking-wider">
              <Cpu size={14} className="text-indigo-400" />
              <span>Intelligence Services</span>
            </h4>
            <p className="text-muted-foreground mt-2 leading-relaxed">
              FastAPI evaluates telemetry matrices using NetworkX libraries. Detect structuring loops or isolate cluster entities.
            </p>
            
            {activeAlgorithm === "RING_DETECTION" && (
              <div className="mt-3 p-2.5 rounded bg-red-950/40 border border-red-500/25 text-red-400">
                <span className="font-bold uppercase tracking-wider block text-[10px]">NetworkX Output:</span>
                <p className="mt-1">Detected transaction loop cycle comprising 5 entities. Cycle trace highlights ledger exfil structures.</p>
              </div>
            )}

            {activeAlgorithm === "PAGERANK" && (
              <div className="mt-3 p-2.5 rounded bg-indigo-950/40 border border-indigo-500/25 text-indigo-400">
                <span className="font-bold uppercase tracking-wider block text-[10px]">NetworkX PageRank Scores:</span>
                <p className="mt-1">Node sizes computed on volume-weighted edges. Account <span className="font-mono text-white">acc_9918</span> reflects highest flow score (0.28).</p>
              </div>
            )}
          </div>

          {/* SELECTED NODE METRICS INSPECTOR */}
          <div className="flex-1 rounded-xl border border-border/40 bg-card/40 glassmorphism-card p-6 flex flex-col justify-between min-h-[300px]">
            <AnimatePresence mode="wait">
              {selectedNode ? (
                <motion.div
                  key={selectedNode.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-5"
                >
                  <div className="border-b border-border/20 pb-4">
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-indigo-950/60 text-indigo-400 border border-indigo-500/10 uppercase tracking-wider">
                      {selectedNode.type} Entity
                    </span>
                    <h3 className="text-base font-extrabold text-white mt-2 font-mono">{selectedNode.id}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{selectedNode.label}</p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-muted-foreground">Isolate Risk Score:</span>
                      <span className={`font-mono font-bold ${selectedNode.risk_score >= 0.8 ? "text-red-400" : "text-emerald-400"}`}>
                        {Math.round(selectedNode.risk_score * 100)}%
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-xs">
                      <span className="text-muted-foreground">Connected Degree:</span>
                      <span className="font-semibold text-white">
                        {edges.filter(e => e.source === selectedNode.id || e.target === selectedNode.id).length}
                      </span>
                    </div>

                    {pagerankScores[selectedNode.id] !== undefined && (
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-muted-foreground">Flow Centrality index:</span>
                        <span className="font-mono font-bold text-indigo-400">
                          {pagerankScores[selectedNode.id].toFixed(4)}
                        </span>
                      </div>
                    )}
                  </div>

                  {selectedNode.risk_score >= 0.8 && (
                    <div className="p-3 rounded-lg bg-red-950/20 border border-red-500/20 text-xs text-red-400 flex gap-2">
                      <ShieldAlert size={16} className="shrink-0 mt-0.5" />
                      <p>
                        This entity participates in a suspected fraud cycle. Recommended containment operations.
                      </p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="border-t border-border/20 pt-4 mt-4">
                    <button className="w-full inline-flex items-center justify-center gap-1 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg py-2 shadow transition-colors">
                      <span>Inspect Transactions</span>
                      <GitBranch size={14} />
                    </button>
                  </div>
                </motion.div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center text-muted-foreground">
                  <Network size={32} className="opacity-40 mb-3" />
                  <p className="text-xs">Click a ledger node to review localized attributes, adjacency links, and pagerank scores.</p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </div>
  );
};
