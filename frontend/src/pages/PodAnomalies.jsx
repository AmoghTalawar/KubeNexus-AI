import { useState, useEffect } from 'react';
import { usePodStream } from '../hooks/useMetricsStream';

const initialPods = [
  { name: 'auth-service-7f89b9c-x2p9q', namespace: 'core-infrastructure', cpu: '12%', mem: '45%', score: 15, scoreWidth: '15%', scoreColor: 'bg-signal-healthy', status: 'Running', statusColor: 'bg-signal-healthy/10 text-signal-healthy border-signal-healthy/20', node: 'ip-10-0-8-22.ec2.internal', restarts: '0', age: '21d 6h', statusDetail: 'Running', cpuSpark: [10,9,12,11,13,12,14,12,13,12,11,12,12,12], memSpark: [42,43,44,45,44,45,46,45,44,45,45,44,45,45] },
  { name: 'payment-gateway-db-0', namespace: 'finance-ops', cpu: '38%', mem: '62%', score: 42, scoreWidth: '42%', scoreColor: 'bg-signal-warning', status: 'Running', statusColor: 'bg-signal-healthy/10 text-signal-healthy border-signal-healthy/20', warning: true, node: 'ip-10-0-4-91.ec2.internal', restarts: '2', age: '7d 3h', statusDetail: 'Running', cpuSpark: [20,25,28,32,35,38,40,36,38,40,38,39,38,38], memSpark: [50,52,55,58,60,62,61,62,63,62,62,62,62,62] },
  { name: 'student-portal-deployment-85b4c...', namespace: 'frontend-apps', cpu: '98%', mem: '85%', score: 94, scoreWidth: '94%', scoreColor: 'bg-signal-critical', status: 'OOMKilled', statusColor: 'bg-signal-critical/20 text-signal-critical border-signal-critical/50 animate-pulse', critical: true, node: 'ip-10-0-12-45.ec2.internal', restarts: '14', age: '4d 12h', statusDetail: 'CrashLoopBackOff', cpuSpark: [10,15,12,20,18,25,40,60,75,95,100,98,0,0], memSpark: [30,35,40,45,50,60,70,80,90,95,100,100,0,0] },
  { name: 'redis-cache-master-0', namespace: 'data-store', cpu: '5%', mem: '22%', score: 8, scoreWidth: '8%', scoreColor: 'bg-signal-info', status: 'Running', statusColor: 'bg-signal-healthy/10 text-signal-healthy border-signal-healthy/20', node: 'ip-10-0-2-17.ec2.internal', restarts: '0', age: '30d 0h', statusDetail: 'Running', cpuSpark: [5,4,5,6,5,5,4,5,5,6,5,5,4,5], memSpark: [20,21,22,21,22,22,21,22,22,21,22,22,22,22] },
  { name: 'ingress-nginx-controller-5c...', namespace: 'ingress-nginx', cpu: '18%', mem: '31%', score: 12, scoreWidth: '12%', scoreColor: 'bg-signal-info', status: 'Running', statusColor: 'bg-signal-healthy/10 text-signal-healthy border-signal-healthy/20', node: 'ip-10-0-6-55.ec2.internal', restarts: '0', age: '14d 8h', statusDetail: 'Running', cpuSpark: [15,16,17,18,17,18,19,18,17,18,18,17,18,18], memSpark: [28,29,30,31,30,31,31,30,31,31,30,31,31,31] },
];

export default function PodAnomalies() {
  const livePods = usePodStream(initialPods);
  const [selectedPod, setSelectedPod] = useState(livePods[2]);
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [filterText, setFilterText] = useState('');
  const [isExporting, setIsExporting] = useState(false);

  // Sync selected pod with live data changes
  useEffect(() => {
    if (selectedPod) {
      const updated = livePods.find(p => p.name === selectedPod.name);
      if (updated && (updated.cpu !== selectedPod.cpu || updated.mem !== selectedPod.mem)) {
        setSelectedPod(updated);
      }
    }
  }, [livePods]);

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert('Data exported successfully! (Simulated)');
    }, 1500);
  };

  const filteredPods = livePods.filter(p => 
    p.name.toLowerCase().includes(filterText.toLowerCase()) || 
    p.namespace.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <div className="flex-1 flex overflow-hidden h-[calc(100vh-56px)]">
      {/* Table Section */}
      <div className="flex-1 overflow-auto p-lg pb-xl">
        {/* Page Header */}
        <div className="flex justify-between items-end mb-lg">
          <div>
            <h1 className="font-headline-2xl text-headline-2xl text-primary mb-xs">Pod Resource Anomalies</h1>
            <p className="font-body-base text-body-base text-text-muted">Real-time inference detecting deviations from historical resource baselines.</p>
          </div>
          <div className="flex gap-sm">
            <div className="flex items-center bg-void-surface border border-outline-variant rounded px-sm py-sm gap-xs focus-within:border-secondary transition-colors">
              <span className="material-symbols-outlined text-text-muted text-[16px]">search</span>
              <input 
                className="bg-transparent border-none text-on-surface font-label-sm text-label-sm focus:ring-0 p-0 w-32 placeholder-text-muted outline-none" 
                placeholder="Filter pods..." 
                type="text" 
                value={filterText}
                onChange={e => setFilterText(e.target.value)}
              />
            </div>
            <button onClick={handleExport} className="px-md py-sm bg-void-surface border border-outline-variant rounded text-label-sm font-label-sm text-on-surface hover:border-secondary transition-colors flex items-center gap-xs">
              <span className="material-symbols-outlined text-[16px]">{isExporting ? 'hourglass_empty' : 'download'}</span>
              {isExporting ? 'Exporting...' : 'Export'}
            </button>
          </div>
        </div>

        {/* Data Grid */}
        <div className="w-full border border-outline-variant rounded bg-void-surface overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-void-base border-b border-outline-variant">
                <th className="py-md px-md font-label-sm text-label-xs text-on-surface-variant uppercase tracking-wider font-semibold">Pod Name</th>
                <th className="py-md px-md font-label-sm text-label-xs text-on-surface-variant uppercase tracking-wider font-semibold">Namespace</th>
                <th className="py-md px-md font-label-sm text-label-xs text-on-surface-variant uppercase tracking-wider font-semibold text-right">CPU Usage</th>
                <th className="py-md px-md font-label-sm text-label-xs text-on-surface-variant uppercase tracking-wider font-semibold text-right">Mem Usage</th>
                <th className="py-md px-md font-label-sm text-label-xs text-on-surface-variant uppercase tracking-wider font-semibold">Anomaly Score</th>
                <th className="py-md px-md font-label-sm text-label-xs text-on-surface-variant uppercase tracking-wider font-semibold text-center">Status</th>
              </tr>
            </thead>
            <tbody className="font-body-base text-body-base text-on-background">
              {filteredPods.map((pod, i) => (
                <tr
                  key={i}
                  onClick={() => { setSelectedPod(pod); setDrawerOpen(true); }}
                  className={`border-b transition-colors group relative cursor-pointer ${pod.critical ? 'border-b-2 border-signal-critical/50 bg-void-raised shadow-[inset_0_0_20px_rgba(255,59,59,0.05)]' : i % 2 === 1 ? 'border-outline-variant/30 bg-void-elevated hover:bg-void-raised' : 'border-outline-variant/30 hover:bg-void-elevated'} ${selectedPod?.name === pod.name ? 'border-l-2 border-l-secondary' : 'border-l-2 border-l-transparent'}`}
                >
                  <td className={`py-sm px-md font-hero text-label-sm ${pod.critical ? 'text-error' : 'text-primary'}`}>{pod.name}</td>
                  <td className="py-sm px-md text-text-muted">{pod.namespace}</td>
                  <td className={`py-sm px-md text-right font-hero text-label-sm ${pod.critical ? 'text-error font-bold' : ''}`}>{pod.cpu}</td>
                  <td className="py-sm px-md text-right font-hero text-label-sm">{pod.mem}</td>
                  <td className="py-sm px-md w-48">
                    <div className="flex items-center gap-sm">
                      <div className="flex-1 h-1.5 bg-surface-container-highest rounded-full overflow-hidden relative">
                        {pod.critical && <div className="absolute inset-0 bg-signal-critical/20 animate-pulse"></div>}
                        <div className={`h-full ${pod.scoreColor} ${pod.critical ? 'shadow-[0_0_10px_rgba(255,59,59,0.8)]' : ''} relative z-10`} style={{ width: pod.scoreWidth }}></div>
                      </div>
                      <span className={`font-hero text-label-xs w-8 text-right ${pod.critical ? 'text-signal-critical font-bold' : 'text-text-muted'}`}>{String(pod.score).padStart(2, '0')}</span>
                    </div>
                  </td>
                  <td className="py-sm px-md text-center">
                    <span className={`inline-flex items-center justify-center px-2 py-0.5 rounded text-label-xs font-label-sm border ${pod.statusColor}`}>{pod.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Side Drawer */}
      {drawerOpen && selectedPod && (
        <aside className="w-[420px] h-full bg-void-surface border-l border-outline-variant shadow-[-8px_0_24px_rgba(0,0,0,0.5)] flex flex-col z-20">
          {/* Drawer Header */}
          <div className="p-md border-b border-outline-variant flex justify-between items-start bg-void-base">
            <div>
              <div className="flex items-center gap-xs mb-xs">
                {selectedPod.critical ? (
                  <>
                    <span className="w-2 h-2 rounded-full bg-signal-critical shadow-[0_0_8px_rgba(255,59,59,0.8)]"></span>
                    <span className="font-label-sm text-label-xs text-signal-critical uppercase tracking-widest font-bold">Critical Anomaly Detected</span>
                  </>
                ) : selectedPod.warning ? (
                  <>
                    <span className="w-2 h-2 rounded-full bg-signal-warning"></span>
                    <span className="font-label-sm text-label-xs text-signal-warning uppercase tracking-widest font-bold">Warning Detected</span>
                  </>
                ) : (
                  <>
                    <span className="w-2 h-2 rounded-full bg-signal-healthy"></span>
                    <span className="font-label-sm text-label-xs text-signal-healthy uppercase tracking-widest font-bold">Pod Healthy</span>
                  </>
                )}
              </div>
              <h2 className="font-hero text-body-lg text-primary break-all leading-tight">{selectedPod.name}</h2>
              <p className="font-body-base text-label-sm text-text-muted mt-xs">Namespace: {selectedPod.namespace}</p>
            </div>
            <button onClick={() => setDrawerOpen(false)} className="text-on-surface-variant hover:text-on-surface transition-colors">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {/* Drawer Content */}
          <div className="flex-1 overflow-y-auto p-md space-y-lg">
            {/* Metadata Grid */}
            <div className="grid grid-cols-2 gap-md bg-void-elevated p-md rounded border border-outline-variant/30">
              <div>
                <p className="font-label-sm text-label-xs text-on-surface-variant uppercase mb-xs">Status</p>
                <p className={`font-body-base text-label-sm font-semibold ${selectedPod.critical ? 'text-error' : selectedPod.warning ? 'text-signal-warning' : 'text-signal-healthy'}`}>{selectedPod.statusDetail}</p>
              </div>
              <div>
                <p className="font-label-sm text-label-xs text-on-surface-variant uppercase mb-xs">Node</p>
                <p className="font-hero text-label-xs text-primary truncate">{selectedPod.node}</p>
              </div>
              <div>
                <p className="font-label-sm text-label-xs text-on-surface-variant uppercase mb-xs">Restarts</p>
                <p className={`font-hero text-label-sm ${parseInt(selectedPod.restarts) > 5 ? 'text-signal-warning' : 'text-on-background'}`}>{selectedPod.restarts} (last 1h)</p>
              </div>
              <div>
                <p className="font-label-sm text-label-xs text-on-surface-variant uppercase mb-xs">Age</p>
                <p className="font-hero text-label-sm text-on-background">{selectedPod.age}</p>
              </div>
            </div>

            {/* AI Insights */}
            <div className="border border-secondary/20 bg-void-highlight/20 p-md rounded relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-secondary"></div>
              <div className="flex items-center gap-sm mb-sm text-secondary">
                <span className="material-symbols-outlined text-[18px]">psychology</span>
                <h3 className="font-headline-xl text-label-sm font-semibold">AI Root Cause Analysis</h3>
              </div>
              {selectedPod.critical ? (
                <p className="font-body-base text-label-sm text-on-background leading-relaxed">
                  Sudden spike in memory usage detected correlating with a deploy event at 14:02 UTC. The process{' '}
                  <span className="font-hero text-label-xs text-primary px-1 bg-void-abyss rounded">node server.js</span>{' '}
                  exhausted allocated limits, triggering OOMKilled. High confidence (94%) of memory leak in recent commit.
                </p>
              ) : selectedPod.warning ? (
                <p className="font-body-base text-label-sm text-on-background leading-relaxed">
                  Resource usage is elevated above historical baseline. Moderate confidence (58%) of upstream dependency pressure on{' '}
                  <span className="font-hero text-label-xs text-primary px-1 bg-void-abyss rounded">{selectedPod.name}</span>.
                  {' '}Monitor closely for further degradation.
                </p>
              ) : (
                <p className="font-body-base text-label-sm text-on-background leading-relaxed">
                  Pod{' '}
                  <span className="font-hero text-label-xs text-primary px-1 bg-void-abyss rounded">{selectedPod.name}</span>{' '}
                  is operating within normal parameters. No anomalies detected. Resource usage is stable against historical baseline.
                </p>
              )}
            </div>

            {/* Sparklines */}
            <div className="space-y-md">
              <h3 className="font-label-sm text-label-sm text-on-surface uppercase tracking-wider border-b border-outline-variant/50 pb-xs">Telemetry (Last 1h)</h3>
              <div>
                <div className="flex justify-between items-end mb-xs">
                  <span className="font-label-sm text-label-xs text-text-muted">CPU Usage</span>
                  <span className={`font-hero text-label-xs ${selectedPod.critical ? 'text-signal-critical' : selectedPod.warning ? 'text-signal-warning' : 'text-signal-healthy'}`}>{selectedPod.cpu} Limit</span>
                </div>
                <div className="h-12 bg-void-elevated rounded border border-outline-variant/30 flex items-end p-xs gap-[2px]">
                  {selectedPod.cpuSpark.map((h, i) => (
                    <div key={i} className={`w-full rounded-t-sm ${h >= 95 ? 'bg-signal-critical shadow-[0_0_5px_rgba(255,59,59,0.5)]' : h >= 60 ? 'bg-signal-warning/50' : 'bg-primary/20'}`} style={{ height: `${Math.max(h, 2)}%` }}></div>
                  ))}
                </div>
              </div>
              <div>
                <div className="flex justify-between items-end mb-xs">
                  <span className="font-label-sm text-label-xs text-text-muted">Memory Usage</span>
                  <span className={`font-hero text-label-xs ${selectedPod.critical ? 'text-error' : selectedPod.warning ? 'text-signal-warning' : 'text-signal-healthy'}`}>{selectedPod.critical ? 'OOM Limit Reached' : selectedPod.mem + ' Used'}</span>
                </div>
                <div className="h-12 bg-void-elevated rounded border border-outline-variant/30 flex items-end p-xs gap-[2px]">
                  {selectedPod.memSpark.map((h, i) => (
                    <div key={i} className={`w-full rounded-t-sm ${h >= 95 ? 'bg-signal-critical shadow-[0_0_5px_rgba(255,59,59,0.5)]' : h >= 80 ? 'bg-signal-warning/50' : 'bg-secondary/20'}`} style={{ height: `${Math.max(h, 2)}%` }}></div>
                  ))}
                </div>
              </div>
            </div>

            {/* Log Snippet */}
            <div className="space-y-sm">
              <div className="flex justify-between items-center border-b border-outline-variant/50 pb-xs">
                <h3 className="font-label-sm text-label-sm text-on-surface uppercase tracking-wider">Tail Logs (last 50 lines)</h3>
                <button className="text-secondary hover:text-secondary-fixed font-label-sm text-label-xs flex items-center gap-xs transition-colors">
                  <span className="material-symbols-outlined text-[14px]">open_in_new</span>Full Logs
                </button>
              </div>
              <div className="bg-void-abyss border border-outline-variant rounded p-sm overflow-x-auto">
                {selectedPod.critical ? (
                  <pre className="font-hero text-label-xs text-text-code leading-relaxed whitespace-pre-wrap">{`[14:01:22] INFO: Connecting to database...
[14:01:23] INFO: Database connected successfully.
[14:01:45] WARN: Garbage collection cycle took > 500ms
[14:01:50] WARN: Memory allocation nearing limit (85%)
[14:02:01] ERROR: Unhandled exception in route /api/students
`}<span className="text-error font-bold">FATAL ERROR: Ineffective mark-compacts near heap limit Allocation failed - JavaScript heap out of memory</span>{`
 1: 0x10d1c90 node::Abort() [node]
 2: 0x10d2fb0 node::OnFatalError(char const*, char const*)
`}<span className="text-signal-critical">[14:02:05] Container exited with code 137 (OOMKilled)</span></pre>
                ) : (
                  <pre className="font-hero text-label-xs text-text-code leading-relaxed whitespace-pre-wrap text-on-surface-variant">{selectedPod.warning
                    ? `[INFO] Starting service health check...\n[INFO] Health check passed.\n[WARN] Upstream latency elevated: 342ms avg\n[INFO] Request processed in 289ms\n[WARN] Connection pool at 78% capacity`
                    : `[INFO] Starting service health check...\n[INFO] Health check passed.\n[INFO] Request processed in 12ms\n[INFO] Request processed in 10ms\n[INFO] Metrics scraped successfully.`}</pre>
                )}
              </div>
            </div>
          </div>

          {/* Drawer Footer */}
          <div className="p-md border-t border-outline-variant bg-void-base flex gap-sm">
            <button className="flex-1 bg-void-raised border border-outline-variant text-on-surface hover:bg-void-surface transition-colors font-label-sm text-label-sm py-sm rounded">
              View Topology
            </button>
            <button className="flex-1 bg-signal-critical/10 border border-signal-critical text-signal-critical hover:bg-signal-critical/20 transition-colors font-label-sm text-label-sm py-sm rounded flex items-center justify-center gap-xs">
              <span className="material-symbols-outlined text-[16px]">restart_alt</span>Restart Pod
            </button>
          </div>
        </aside>
      )}
    </div>
  );
}
