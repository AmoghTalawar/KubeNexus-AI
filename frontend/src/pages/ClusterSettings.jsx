import { useState } from 'react';

const agents = [
  { name: 'Metrics Agent (CPU/Mem)', desc: 'Collects high-resolution cAdvisor and kubelet metrics at 10s intervals.', active: true },
  { name: 'Log Aggregation Agent', desc: 'Streams container stdout/stderr to central void-storage. Includes structural parsing.', active: true },
  { name: 'eBPF Network Tracer', desc: 'Deep packet inspection and L7 payload tracing. High overhead warning.', active: false },
];

const hooks = [
  { icon: '#', iconStyle: { color: '#E01E5A', fontFamily: 'IBM Plex Mono', fontSize: 16 }, bg: 'rgba(74,21,75,0.2)', border: 'rgba(74,21,75,0.5)', name: '#sre-incidents', detail: 'https://hooks.slack.com/services/T0000...', status: 'healthy' },
  { iconMaterial: 'call_merge', iconColor: '#067A46', bg: 'rgba(6,122,70,0.2)', border: 'rgba(6,122,70,0.5)', name: 'PD - Core Infrastructure', detail: 'Routing Key: 8a9b...2f1c', status: 'healthy' },
  { iconMaterial: 'public', iconColor: '#4A6280', bg: 'rgba(30,35,40,0.5)', border: 'rgba(62,72,80,0.5)', name: 'Custom ITSM Endpoint', detail: 'HTTP 503 Service Unavailable', status: 'error' },
];

export default function ClusterSettings() {
  const [agentStates, setAgentStates] = useState(agents.map(a => a.active));
  const [selectedModel, setSelectedModel] = useState('pro');

  return (
    <main className="flex-1 overflow-y-auto bg-[#0f1418] p-6 lg:p-12 relative">
      {/* Background grid */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '48px 48px' }}></div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="font-['IBM_Plex_Mono'] text-2xl text-[#F0F6FF] mb-2">Cluster Configuration</h2>
          <p className="text-[#4A6280] text-[15px] max-w-2xl">
            Manage agent deployments, define AI operational models, and configure external alerting hooks for the{' '}
            <span className="font-['IBM_Plex_Mono'] text-xs text-[#7DD3FC]">US-EAST-1</span> fleet.
          </p>
        </div>

        {/* Bento Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="xl:col-span-2 flex flex-col gap-6">
            {/* Agent Configuration */}
            <section className="bg-[#0F2240] border border-[rgba(255,255,255,0.05)] rounded-lg p-6 relative group transition-all duration-300 hover:border-[rgba(62,72,80,1)]">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#00B4FF]">memory</span>
                  <h3 className="text-[#F0F6FF] text-lg">Agent Deployment</h3>
                </div>
                <span className="bg-[#152B4E] text-[#4A6280] border border-[rgba(62,72,80,0.5)] px-2 py-1 rounded text-xs uppercase">DaemonSet Config</span>
              </div>
              <p className="text-[#4A6280] text-[15px] mb-6">Select which telemetry collection agents to deploy across cluster nodes. Changes trigger a rolling restart of the nexus-daemonset.</p>
              <div className="space-y-3">
                {agents.map((agent, i) => (
                  <div key={i} className={`bg-[#070F1C] border border-[rgba(62,72,80,0.5)] rounded-lg p-4 flex items-center justify-between hover:bg-[#0C1A2E] transition-colors ${!agentStates[i] ? 'opacity-70 grayscale' : ''}`}>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-[#F0F6FF] font-medium text-[15px]">{agent.name}</h4>
                        <span className={`px-1.5 py-0.5 rounded text-[10px] uppercase border ${agentStates[i] ? 'bg-[rgba(0,229,196,0.2)] text-[#00E5C4] border-[rgba(0,229,196,0.3)]' : 'bg-[#30353a] text-[#4A6280] border-[rgba(62,72,80,1)]'}`}>
                          {agentStates[i] ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                      <p className="text-[#4A6280] text-[13px]">{agent.desc}</p>
                    </div>
                    {/* Toggle */}
                    <label className="relative inline-flex items-center cursor-pointer shrink-0 ml-4">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={agentStates[i]}
                        onChange={() => setAgentStates(s => s.map((v, j) => j === i ? !v : v))}
                      />
                      <div className={`w-11 h-6 rounded-full border transition-colors relative ${agentStates[i] ? 'bg-[rgba(116,255,225,0.2)] border-[#74ffe1]' : 'bg-[#152B4E] border-[rgba(62,72,80,1)]'}`}>
                        <div className={`absolute top-[2px] left-[2px] w-5 h-5 rounded-full border transition-transform ${agentStates[i] ? 'translate-x-5 bg-[#74ffe1] border-[#74ffe1]' : 'bg-[#dee3e9] border-[rgba(62,72,80,1)]'}`}></div>
                      </div>
                    </label>
                  </div>
                ))}
              </div>
            </section>

            {/* AI Model Selection */}
            <section className="bg-[#0F2240] border border-[rgba(255,255,255,0.05)] rounded-lg p-6 relative group transition-all duration-300 hover:border-[rgba(62,72,80,1)]">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#89ceff]">model_training</span>
                  <h3 className="text-[#F0F6FF] text-lg">AI Inference Engine</h3>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Pro Model */}
                <label className="cursor-pointer relative">
                  <input type="radio" name="ai_model" className="sr-only peer" value="pro" checked={selectedModel === 'pro'} onChange={() => setSelectedModel('pro')} />
                  <div className={`h-full bg-[#070F1C] border-2 rounded-lg p-4 transition-all ${selectedModel === 'pro' ? 'border-[#74ffe1]' : 'border-[rgba(62,72,80,0.5)] hover:border-[rgba(62,72,80,1)]'}`}>
                    <div className="flex justify-between items-start mb-3">
                      <div className={`p-2 rounded ${selectedModel === 'pro' ? 'bg-[rgba(116,255,225,0.1)] text-[#74ffe1]' : 'bg-[#30353a] text-[#4A6280]'}`}>
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
                      </div>
                      {selectedModel === 'pro' && (
                        <span className="bg-[rgba(116,255,225,0.2)] text-[#74ffe1] border border-[rgba(116,255,225,0.5)] px-1.5 py-0.5 rounded text-[10px] uppercase tracking-wider">Active</span>
                      )}
                    </div>
                    <h4 className="text-[#F0F6FF] font-bold mb-1 text-[15px]">Nexus Pro (LLM)</h4>
                    <p className="text-[#4A6280] text-[13px] mb-4">Advanced anomaly detection utilizing contextual log analysis and natural language query generation.</p>
                    <div className="flex items-center gap-2 text-xs text-[#7DD3FC] font-['IBM_Plex_Mono']">
                      <span className="material-symbols-outlined text-[16px]">speed</span>
                      <span>Latency: ~450ms</span>
                    </div>
                  </div>
                  {selectedModel === 'pro' && <div className="absolute inset-0 rounded-lg shadow-[0_0_15px_rgba(116,255,225,0.15)] pointer-events-none"></div>}
                </label>

                {/* Core Model */}
                <label className="cursor-pointer relative">
                  <input type="radio" name="ai_model" className="sr-only peer" value="core" checked={selectedModel === 'core'} onChange={() => setSelectedModel('core')} />
                  <div className={`h-full bg-[#070F1C] border rounded-lg p-4 transition-all ${selectedModel === 'core' ? 'border-[#74ffe1]' : 'border-[rgba(62,72,80,0.5)] hover:border-[rgba(62,72,80,1)]'}`}>
                    <div className="flex justify-between items-start mb-3">
                      <div className="bg-[#30353a] p-2 rounded text-[#4A6280]">
                        <span className="material-symbols-outlined">analytics</span>
                      </div>
                    </div>
                    <h4 className="text-[#F0F6FF] font-bold mb-1 text-[15px]">Nexus Core (Heuristic)</h4>
                    <p className="text-[#4A6280] text-[13px] mb-4">Statistical baselining and threshold-based alerts. Lower overhead, suitable for edge deployments.</p>
                    <div className="flex items-center gap-2 text-xs text-[#4A6280] font-['IBM_Plex_Mono']">
                      <span className="material-symbols-outlined text-[16px]">speed</span>
                      <span>Latency: ~12ms</span>
                    </div>
                  </div>
                </label>
              </div>
            </section>
          </div>

          {/* Right Column */}
          <div className="xl:col-span-1 flex flex-col gap-6">
            {/* Alert Hooks */}
            <section className="bg-[#0F2240] border border-[rgba(255,255,255,0.05)] rounded-lg p-6 flex flex-col flex-1">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#ffb86e]">webhook</span>
                  <h3 className="text-[#F0F6FF] text-lg">Alert Hooks</h3>
                </div>
                <button className="text-[#74ffe1] hover:text-[#41fddb] transition-colors p-1 rounded hover:bg-[#070F1C] border border-transparent hover:border-[rgba(62,72,80,0.5)]">
                  <span className="material-symbols-outlined text-[20px]">add</span>
                </button>
              </div>
              <p className="text-[#4A6280] mb-4 text-[14px]">Routing targets for critical incident escalation.</p>
              <div className="flex-1 space-y-3">
                {hooks.map((hook, i) => (
                  <div key={i} className={`bg-[#070F1C] rounded p-3 flex items-start gap-4 relative overflow-hidden border ${hook.status === 'error' ? 'border-[rgba(255,59,59,0.3)] bg-[rgba(147,0,10,0.1)]' : 'border-[rgba(62,72,80,0.3)]'}`}>
                    {hook.status === 'error' && <div className="absolute top-0 left-0 w-1 h-full bg-[#FF3B3B]"></div>}
                    <div className={`mt-1 w-8 h-8 rounded flex items-center justify-center shrink-0 ${hook.status === 'error' ? 'ml-1' : ''}`} style={{ backgroundColor: hook.bg, border: `1px solid ${hook.border}` }}>
                      {hook.icon ? (
                        <span style={hook.iconStyle}>{hook.icon}</span>
                      ) : (
                        <span className="material-symbols-outlined text-[18px]" style={{ color: hook.iconColor }}>{hook.iconMaterial}</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className={`font-medium truncate text-[15px] ${hook.status === 'error' ? 'text-[#ffb4ab]' : 'text-[#F0F6FF]'}`}>{hook.name}</h4>
                        <div className={`w-2 h-2 rounded-full shrink-0 ml-2 ${hook.status === 'healthy' ? 'bg-[#00E5C4] shadow-[0_0_8px_rgba(0,229,196,0.5)]' : 'bg-[#FF3B3B] shadow-[0_0_8px_rgba(255,59,59,0.5)] animate-pulse'}`} title={hook.status === 'healthy' ? 'Healthy' : 'Failing'}></div>
                      </div>
                      <p className={`text-xs truncate mt-0.5 ${hook.status === 'error' ? 'text-[rgba(255,180,171,0.7)]' : 'text-[#4A6280]'}`}>{hook.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Action Panel */}
            <div className="bg-[#152B4E] border border-[rgba(62,72,80,1)] rounded-lg p-4 shadow-[0_4px_24px_rgba(0,0,0,0.5)]">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#4A6280]">Unsaved changes detected.</span>
                <div className="flex gap-2">
                  <button className="px-4 py-2 rounded border border-[rgba(62,72,80,1)] text-[#F0F6FF] hover:bg-[#0F2240] transition-colors text-sm font-bold">Discard</button>
                  <button className="px-4 py-2 rounded bg-[#74ffe1] text-[#00382e] hover:brightness-110 transition-colors text-sm font-bold shadow-[0_0_12px_rgba(116,255,225,0.2)]">Apply Config</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
