from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import networkx as nx

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/graph")
def get_dependency_graph():
    G = nx.DiGraph()
    # Define nodes with healthy/critical statuses
    nodes = [
        {"id": "frontend-app", "label": "frontend-app", "status": "healthy", "namespace": "default"},
        {"id": "auth-service", "label": "auth-service", "status": "warning", "namespace": "security"},
        {"id": "user-db", "label": "user-db", "status": "healthy", "namespace": "data"},
        {"id": "student-portal-7d9f8c", "label": "student-portal-7d9f8c", "status": "critical", "namespace": "apps"},
        {"id": "payment-gateway", "label": "payment-gateway", "status": "healthy", "namespace": "finance"},
        {"id": "course-api", "label": "course-api", "status": "healthy", "namespace": "apps"},
        {"id": "redis-cache", "label": "redis-cache", "status": "warning", "namespace": "data"}
    ]
    
    for node in nodes:
        G.add_node(node["id"], **node)
        
    edges = [
        {"source": "frontend-app", "target": "student-portal-7d9f8c", "confidence": 0.9},
        {"source": "student-portal-7d9f8c", "target": "auth-service", "confidence": 0.85},
        {"source": "auth-service", "target": "user-db", "confidence": 0.95},
        {"source": "student-portal-7d9f8c", "target": "course-api", "confidence": 0.6},
        {"source": "student-portal-7d9f8c", "target": "payment-gateway", "confidence": 0.4},
        {"source": "course-api", "target": "redis-cache", "confidence": 0.7},
        {"source": "payment-gateway", "target": "auth-service", "confidence": 0.8}
    ]
    
    for edge in edges:
        G.add_edge(edge["source"], edge["target"], confidence=edge["confidence"])
        
    return {
        "nodes": [{"id": n, **G.nodes[n]} for n in G.nodes()],
        "links": [{"source": u, "target": v, **G.edges[u, v]} for u, v in G.edges()]
    }

@app.get("/api/overview")
def get_overview_stats():
    return {
        "health_score": 72,
        "active_incidents": 2,
        "anomalies_detected": 14,
        "pods_running": 42
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
