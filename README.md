# KubeNexus AI

**AI Agents for Real-Time Pod Resource Discovery and Dependency Mapping**

![KubeNexus Version](https://img.shields.io/badge/version-1.0--MVP-blue.svg)
![Event](https://img.shields.io/badge/Hackathon-ABB_Accelerator_Theme_2-brightgreen.svg)

KubeNexus AI transforms Kubernetes observability from passive metric display into active operational intelligence. Where Prometheus shows *what* is happening and Grafana shows *where*, KubeNexus AI explains **why** — identifying root causes, tracing cascading failures through service dependencies, and prescribing corrective actions in natural language.

## 🌟 Key Features

*   **Real-time Anomaly Detection**: Specialized AI agents monitor CPU, Memory, Storage, Network, and Logs to instantly identify pod-level anomalies.
*   **Live Dependency Graphs**: Interactive, D3-powered force-directed graphs visualize service topologies and automatically highlight root-cause vs. affected downstream pods.
*   **Ask KubeNexus (NLP Q&A)**: A natural language interface powered by local LLMs (Ollama) allowing operators to ask questions like *"Why is auth-service slow?"* and receive metric-backed answers.
*   **Actionable Recommendations**: Clear, prioritized remediation steps dynamically generated during active incidents.
*   **Edge-Ready**: Designed to operate efficiently on edge and single-node clusters (K3s, Minikube, kubeadm).

## 🚀 Getting Started

### Prerequisites
*   Node.js (v18+)
*   npm or yarn

### Installation

1.  Clone the repository and navigate into the application directory:
    ```bash
    cd KubeNexus_App/frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
4.  Open your browser and navigate to `http://localhost:5173` (or the port specified by Vite).

## 🧭 Dashboard Navigation

The application is structured as a Single-Page Application (SPA) with the following key views:

*   **`/` (Cluster Overview)**: At-a-glance health snapshot of the entire cluster, active incident counts, and sparklines.
*   **`/pods` (Pod Resource Table)**: Live telemetry for individual pods with anomaly scores and agent evidence drawers.
*   **`/graph` (Dependency Graph)**: Interactive map of service communications and cascading fault blast radius.
*   **`/agents` (Agent Insight Panel)**: Deep dive into the logic and debate protocol of individual detection agents.
*   **`/timeline` (Anomaly Timeline)**: Chronological stream of all system events, detections, and alerts.
*   **`/ask` (Ask KubeNexus)**: Natural language incident investigation chat.
*   **`/settings`**: Configure detection thresholds, polling intervals, and Prometheus connections.

## 🛠️ Technology Stack

*   **Frontend**: React 18, React Router DOM, Tailwind CSS
*   **Visualizations**: D3.js (Topology Graph), Recharts (Metrics & Sparklines)
*   **Backend Interop**: WebSockets (Real-time telemetry), REST/FastAPI
*   **Monitoring Sources**: Prometheus, kube-state-metrics
*   **AI Engine**: Local LLM (Ollama) for NLP, bespoke Python analytical agents

## 🤝 Contributing

This project was developed for the **ABB Accelerator Hackathon**. For contributions to MVP functionality or Phase 2 enhancements (e.g., Light Theme, Postmortem Generator), please open an issue or submit a pull request!
