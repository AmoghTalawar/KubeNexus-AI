import { useState, useRef, useEffect } from 'react';
import { useLogStream } from '../hooks/useMetricsStream';

const histogramHeights = [20,35,45,30,50,60,40,80,95,85,70,55,45,60,40,30,20,15,25,40,50,35,20,25,45,60,75,65,40,30];
const initialLogLines = [
  { time: '2023-10-27 14:02:11', level: 'INFO', levelColor: 'text-signal-info', msg: 'api-server: Request received for /api/v1/pods from 10.244.0.1:40502', bg: '' },
  { time: '2023-10-27 14:02:12', level: 'INFO', levelColor: 'text-signal-info', msg: 'scheduler: Successfully assigned default/payment-service-784f9b8c-x9j2k to node-worker-02', bg: '' },
  { time: '2023-10-27 14:02:15', level: 'WARN', levelColor: 'text-signal-warning', msg: 'kubelet: Container memory usage for user-auth-db is approaching limit (85%)', bg: 'bg-signal-warning/5' },
  { time: '2023-10-27 14:02:16', level: 'INFO', levelColor: 'text-signal-info', msg: 'ingress-controller: Reloading NGINX configuration', bg: '' },
  { time: '2023-10-27 14:02:18', level: 'ERROR', levelColor: 'text-signal-critical', msg: 'payment-service: ConnectionRefusedError: Unable to connect to redis-cache-master.default.svc.cluster.local:6379', bg: 'bg-signal-critical/10', critical: true },
  { time: '2023-10-27 14:02:18', level: '', levelColor: '', msg: '    at Object.connect (/app/node_modules/redis/index.js:142:15)', bg: 'bg-signal-critical/5', msgColor: 'text-error-container', indent: true },
  { time: '2023-10-27 14:02:18', level: '', levelColor: '', msg: '    at main (/app/src/services/payment.js:45:9)', bg: 'bg-signal-critical/5 border-b border-signal-critical/30', msgColor: 'text-error-container', indent: true },
  { time: '2023-10-27 14:02:19', level: 'WARN', levelColor: 'text-signal-warning', msg: 'payment-service: Retrying connection to redis (Attempt 1/3)...', bg: 'bg-signal-warning/5' },
  { time: '2023-10-27 14:02:22', level: 'INFO', levelColor: 'text-signal-info', msg: 'metrics-server: Scraped 1450 targets in 1.2s', bg: '' },
  { time: '2023-10-27 14:02:25', level: 'ERROR', levelColor: 'text-signal-critical', msg: 'payment-service: ConnectionRefusedError: Max retries reached. Payment gateway offline.', bg: 'bg-signal-critical/10', critical: true },
  { time: '2023-10-27 14:02:26', level: 'INFO', levelColor: 'text-signal-info', msg: 'auto-scaler: Scaling down deployment/frontend from 5 to 4 replicas', bg: '' },
];

export default function LogExplorer() {
  const [filterQuery, setFilterQuery] = useState('');
  const [activeLevels, setActiveLevels] = useState({ ERROR: true, WARN: false, INFO: false });
  const liveLogs = useLogStream(initialLogLines);
  const logContainerRef = useRef(null);

  const scrollToBottom = () => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [liveLogs]);

  const toggleLevel = (level) => {
    setActiveLevels(prev => ({ ...prev, [level]: !prev[level] }));
  };

  const displayLogs = liveLogs.filter(log => {
    if (log.level && !activeLevels[log.level]) return false;
    if (filterQuery && !log.msg.toLowerCase().includes(filterQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <main className="flex-1 overflow-hidden flex flex-col p-lg gap-md max-w-[1600px] mx-auto w-full h-[calc(100vh-56px)]">
      {/* Controls Area */}
      <div className="flex flex-col gap-sm">
        {/* Histogram */}
        <div className="bg-void-surface border border-outline-variant rounded p-md flex flex-col h-32 relative group">
          <div className="flex justify-between items-center mb-xs">
            <span className="font-label-xs text-label-xs text-text-muted uppercase tracking-wider">Log Volume (Last 1h)</span>
            <span className="font-label-xs text-label-xs text-signal-info">Peak: 1,420 lines/s</span>
          </div>
          <div className="flex-1 flex items-end gap-[2px] w-full px-sm pb-sm">
            {histogramHeights.map((h, i) => (
              <div key={i} className="flex-1 rounded-t-sm" style={{ height: `${h}%`, backgroundColor: h >= 90 ? '#FF3B3B' : h >= 60 ? '#FF8C00' : '#00B4FF', opacity: 0.7 }}></div>
            ))}
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex gap-sm items-center flex-wrap">
          <div className="flex bg-void-surface border border-outline-variant rounded p-xs gap-xs">
            <button className="px-md py-xs text-on-surface-variant font-label-sm text-label-sm rounded hover:bg-void-raised transition-colors">15m</button>
            <button className="px-md py-xs bg-void-highlight text-secondary font-label-sm text-label-sm rounded border border-secondary/30">1h</button>
            <button className="px-md py-xs text-on-surface-variant font-label-sm text-label-sm rounded hover:bg-void-raised transition-colors">6h</button>
          </div>
          <div className="flex items-center bg-void-surface border border-outline-variant rounded px-md py-sm gap-sm w-48">
            <span className="material-symbols-outlined text-text-muted text-[18px]">category</span>
            <select defaultValue="default" className="bg-transparent border-none text-on-surface font-label-sm text-label-sm focus:ring-0 p-0 w-full cursor-pointer appearance-none">
              <option>kube-system</option>
              <option value="default">default</option>
              <option>monitoring</option>
            </select>
          </div>
          <div className="flex-1 flex items-center bg-void-surface border border-outline-variant rounded px-md py-sm gap-sm focus-within:border-secondary transition-colors min-w-[200px]">
            <span className="material-symbols-outlined text-secondary text-[18px]">terminal</span>
            <input 
              className="bg-transparent border-none text-on-surface font-label-sm text-label-sm focus:ring-0 p-0 w-full placeholder-text-muted font-display" 
              placeholder="grep 'Exception' | wc -l..." 
              type="text" 
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)} 
            />
          </div>
          <button className="bg-primary text-on-primary px-lg py-sm rounded font-label-sm text-label-sm hover:bg-primary-fixed-dim transition-colors flex items-center gap-sm">
            <span className="material-symbols-outlined text-[18px]">play_arrow</span>Run Query
          </button>
        </div>
      </div>

      {/* Workspace Split */}
      <div className="flex-1 flex gap-md min-h-0">
        {/* Log Stream */}
        <div className="flex-1 bg-void-abyss border border-outline-variant rounded overflow-hidden flex flex-col relative">
          {/* Stream Header */}
          <div className="bg-void-surface border-b border-outline-variant py-xs px-md flex items-center justify-between z-10">
            <div className="flex gap-lg">
              <span className="font-label-xs text-label-xs text-text-muted w-[140px]">TIMESTAMP</span>
              <span className="font-label-xs text-label-xs text-text-muted w-[60px]">LEVEL</span>
              <span className="font-label-xs text-label-xs text-text-muted">MESSAGE</span>
            </div>
            <div className="flex items-center gap-sm">
              <span className="font-label-xs text-label-xs text-secondary animate-pulse">● LIVE</span>
              <button onClick={scrollToBottom} className="text-text-muted hover:text-on-surface">
                <span className="material-symbols-outlined text-[16px]">vertical_align_bottom</span>
              </button>
            </div>
          </div>

          {/* Logs */}
          <div ref={logContainerRef} className="flex-1 overflow-y-auto font-display text-[13px] leading-[20px] pb-lg scroll-smooth">
            {displayLogs.map((line, i) => (
              <div key={i} className={`flex items-start px-md py-[2px] hover:bg-void-surface relative group border-b border-white/5 ${line.bg}`}>
                <div className={`absolute left-0 top-0 bottom-0 w-[2px] ${line.critical ? 'bg-signal-critical shadow-[0_0_8px_rgba(255,59,59,0.8)]' : 'bg-transparent'} transition-colors`}></div>
                <div className="w-[140px] shrink-0 text-text-muted select-none">{line.time}</div>
                <div className={`w-[60px] shrink-0 font-bold select-none ${line.levelColor}`}>{line.level ? `[${line.level}]` : ''}</div>
                <div className={`flex-1 break-words ${line.msgColor || (line.critical ? 'text-error' : 'text-on-surface-variant')}`}>{line.msg}</div>
              </div>
            ))}
            {displayLogs.length === 0 && (
              <div className="p-md text-text-muted text-center italic">No logs match the current filters.</div>
            )}
          </div>
        </div>

        {/* Facets Sidebar */}
        <div className="w-80 bg-void-surface border border-outline-variant rounded flex flex-col overflow-hidden">
          <div className="p-md border-b border-outline-variant bg-void-elevated">
            <h3 className="font-headline-xl text-[16px] text-on-surface flex items-center gap-sm">
              <span className="material-symbols-outlined text-[18px] text-secondary">filter_list</span>Facets
            </h3>
          </div>
          <div className="flex-1 overflow-y-auto p-md flex flex-col gap-lg">
            {/* Pod Facet */}
            <div className="flex flex-col gap-sm">
              <div className="flex justify-between items-center">
                <span className="font-label-sm text-label-sm text-text-muted uppercase tracking-wider">Pod</span>
                <span className="font-label-xs text-label-xs text-secondary cursor-pointer hover:underline">Clear</span>
              </div>
              <div className="flex flex-col gap-[2px]">
                {[['payment-service-784f', '1.2k', true],['api-server-core-v2', '843', false],['redis-cache-master', '42', false]].map(([name, count, checked]) => (
                  <label key={name} className="flex items-center gap-sm p-xs rounded hover:bg-void-raised cursor-pointer group">
                    <input defaultChecked={checked} className="rounded border-outline-variant bg-transparent text-secondary focus:ring-secondary/50" type="checkbox" />
                    <span className="font-label-sm text-label-sm text-on-surface-variant group-hover:text-on-surface flex-1 truncate">{name}</span>
                    <span className="font-label-xs text-label-xs text-text-muted bg-void-abyss px-[4px] rounded">{count}</span>
                  </label>
                ))}
              </div>
              <button className="text-left font-label-xs text-label-xs text-secondary mt-xs pl-xs hover:underline">+ Show 24 more</button>
            </div>
            <div className="h-px bg-outline-variant w-full opacity-50"></div>
            {/* Level Facet */}
            <div className="flex flex-col gap-sm">
              <span className="font-label-sm text-label-sm text-text-muted uppercase tracking-wider">Level</span>
              <div className="flex flex-col gap-[2px]">
                {[['ERROR', 'text-signal-critical', 'text-signal-critical', 'bg-signal-critical/10', 'border-signal-critical/20', '84', activeLevels.ERROR],
                  ['WARN', 'text-signal-warning', 'text-signal-warning', 'bg-signal-warning/10', 'border-signal-warning/20', '215', activeLevels.WARN],
                  ['INFO', 'text-signal-info', 'text-signal-info', 'bg-signal-info/10', 'border-signal-info/20', '4.5k', activeLevels.INFO]
                ].map(([lbl, chkColor, txtColor, bg, border, count, checked]) => (
                  <label key={lbl} className="flex items-center gap-sm p-xs rounded hover:bg-void-raised cursor-pointer group">
                    <input 
                      checked={checked} 
                      onChange={() => toggleLevel(lbl)}
                      className={`rounded border-outline-variant bg-transparent ${chkColor} focus:ring-0`} 
                      type="checkbox" 
                    />
                    <span className={`font-label-sm text-label-sm ${txtColor} flex-1`}>{lbl}</span>
                    <span className={`font-label-xs text-label-xs ${txtColor} ${bg} px-[4px] rounded border ${border}`}>{count}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="h-px bg-outline-variant w-full opacity-50"></div>
            {/* Node Facet */}
            <div className="flex flex-col gap-sm">
              <span className="font-label-sm text-label-sm text-text-muted uppercase tracking-wider">Node</span>
              <div className="flex flex-col gap-[2px]">
                {['ip-10-0-1-14.ec2', 'ip-10-0-2-88.ec2'].map(n => (
                  <label key={n} className="flex items-center gap-sm p-xs rounded hover:bg-void-raised cursor-pointer group">
                    <input className="rounded border-outline-variant bg-transparent text-secondary focus:ring-secondary/50" type="checkbox" />
                    <span className="font-label-sm text-label-sm text-on-surface-variant group-hover:text-on-surface flex-1 truncate">{n}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
