import networkx as nx
from typing import Dict, List, Any

class GraphService:
    def __init__(self):
        # Initialize an empty NetworkX graph
        self.g = nx.DiGraph()
        self._populate_mock_network()

    def _populate_mock_network(self):
        """
        Populate the graph with a mix of normal accounts and a fraud ring.
        """
        # Node attributes: type (ACCOUNT, MERCHANT, DEVICE, IP), label, risk_score
        nodes = [
            # Fraud Ring nodes
            ("acc_9918", {"type": "ACCOUNT", "label": "Primary Target", "risk_score": 0.94}),
            ("acc_9919", {"type": "ACCOUNT", "label": "Mule A", "risk_score": 0.88}),
            ("acc_9920", {"type": "ACCOUNT", "label": "Mule B", "risk_score": 0.82}),
            ("acc_9921", {"type": "ACCOUNT", "label": "Layering Shell", "risk_score": 0.90}),
            ("acc_9922", {"type": "ACCOUNT", "label": "Cashout Mule", "risk_score": 0.95}),
            
            # Shared infrastructure
            ("dev_8820", {"type": "DEVICE", "label": "Shared Device ID", "risk_score": 0.75}),
            ("ip_182_9", {"type": "IP", "label": "Suspicious VPN IP", "risk_score": 0.80}),
            
            # Safe nodes
            ("acc_1101", {"type": "ACCOUNT", "label": "Normal Client", "risk_score": 0.05}),
            ("mer_4402", {"type": "MERCHANT", "label": "Legitimate Retailer", "risk_score": 0.01}),
        ]
        self.g.add_nodes_from(nodes)

        # Edges (transaction streams and associations)
        edges = [
            # Fraud Ring cycle/structuring path
            ("acc_9918", "acc_9919", {"relation": "TRANSFER", "amount": 95000.0, "currency": "USD"}),
            ("acc_9919", "acc_9920", {"relation": "TRANSFER", "amount": 92000.0, "currency": "USD"}),
            ("acc_9920", "acc_9921", {"relation": "TRANSFER", "amount": 90000.0, "currency": "USD"}),
            ("acc_9921", "acc_9922", {"relation": "TRANSFER", "amount": 88000.0, "currency": "USD"}),
            ("acc_9922", "acc_9918", {"relation": "TRANSFER", "amount": 10000.0, "currency": "USD"}), # circular return
            
            # Device/IP linkings
            ("acc_9918", "dev_8820", {"relation": "USED_DEVICE", "amount": 0.0, "currency": ""}),
            ("acc_9919", "dev_8820", {"relation": "USED_DEVICE", "amount": 0.0, "currency": ""}),
            ("acc_9921", "ip_182_9", {"relation": "LOGGED_IP", "amount": 0.0, "currency": ""}),
            ("acc_9922", "ip_182_9", {"relation": "LOGGED_IP", "amount": 0.0, "currency": ""}),

            # Safe relations
            ("acc_1101", "mer_4402", {"relation": "PURCHASE", "amount": 120.50, "currency": "USD"})
        ]
        self.g.add_edges_from(edges)

    def get_network_json(self) -> Dict[str, List[Dict[str, Any]]]:
        """
        Export the network in format friendly for SigmaJS, Cytoscape, or React Force Graph.
        """
        nodes = []
        for node_id, data in self.g.nodes(data=True):
            nodes.append({
                "id": node_id,
                **data
            })
            
        edges = []
        for source, target, data in self.g.edges(data=True):
            edges.append({
                "source": source,
                "target": target,
                **data
            })
            
        return {"nodes": nodes, "edges": edges}

    def detect_fraud_rings(self) -> List[List[str]]:
        """
        Compute strongly connected components or cycles to highlight suspicious transaction loops.
        """
        # Cycle detection on Directed Graph
        cycles = list(nx.simple_cycles(self.g))
        return cycles

    def compute_node_influence(self) -> Dict[str, float]:
        """
        Run PageRank on the graph to find high-risk central hubs.
        """
        pagerank = nx.pagerank(self.g, weight="amount")
        return {str(k): float(v) for k, v in pagerank.items()}

graph_service = GraphService()
