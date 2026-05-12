import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const initialAlerts = [
  { severity: 'Crit', sevColor: 'text-signal-critical border-signal-critical/40 bg-signal-critical/10', name: 'KubePodCrashLooping', source: 'payments-service-pod-x9v', duration: '14m', status: 'Firing', statusColor: 'text-signal-critical', critical: true, acked: false },
  { severity: 'Warn', sevColor: 'text-signal-warning border-signal-warning/40 bg-signal-warning/10', name: 'HighCPUUsage', source: 'analytics-worker-node-2', duration: '42m', status: 'Firing', statusColor: 'text-signal-warning', critical: false, acked: false },
  { severity: 'Info', sevColor: 'text-signal-info border-signal-info/40 bg-signal-info/10', name: 'NodeDiskFillingUp', source: 'db-replica-set-01', duration: '2h', status: "Ack'd", statusColor: 'text-signal-neutral', critical: false, acked: true },
  { severity: 'Crit', sevColor: 'text-signal-critical border-signal-critical/40 bg-signal-critical/10', name: 'TargetDown', source: 'auth-gateway-svc', duration: '3m', status: 'Firing', statusColor: 'text-signal-critical', critical: true, acked: false },
];

export default function AlertsManagement() {
  const navigate = useNavigate();
  const [alerts, setAlerts] = useState(initialAlerts);
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'firing'
  const [selectedAlert, setSelectedAlert] = useState(initialAlerts[0]);

  const handleAck = (e, index) => {
    e.stopPropagation();
    setAlerts(prev => {
      const newAlerts = [...prev];
      newAlerts[index] = { ...newAlerts[index], acked: true, status: "Ack'd", statusColor: 'text-signal-neutral' };
      return newAlerts;
    });
  };

  const displayedAlerts = filterMode === 'firing' ? alerts.filter(a => !a.acked) : alerts;
  
  const firingCount = alerts.filter(a => !a.acked).length;
  const criticalCount = alerts.filter(a => a.severity === 'Crit' && !a.acked).length;
  const warnCount = alerts.filter(a => a.severity === 'Warn' && !a.acked).length;

  return (
    <div className="p-lg max-w-[1600px] mx-auto w-full flex flex-col gap-lg flex-1">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-md border-b border-outline-variant pb-sm">
        <div>
          <h1 className="font-headline-2xl text-headline-2xl text-text-primary mb-xs">Alerts Management</h1>
          <p className="font-body-base text-body-base text-text-muted">Monitor, acknowledge, and resolve active system incidents.</p>
        </div>
        <div className="flex gap-md">
          <button className="px-md py-xs rounded-t-lg bg-void-surface border border-b-0 border-outline-variant text-primary font-label-sm text-label-sm relative z-10 -mb-[1px]">Active Alerts</button>
          <button className="px-md py-xs text-on-surface-variant hover:text-primary font-label-sm text-label-sm transition-colors">Alerting Rules</button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
        <div className="bg-void-surface border border-outline-variant border-b-[3px] border-b-signal-critical rounded p-md flex flex-col justify-between relative overflow-hidden shadow-[0_4px_30px_rgba(255,59,59,0.1)] group hover:border-signal-critical transition-colors">
          <div className="absolute top-0 right-0 w-32 h-32 bg-signal-critical/10 rounded-full blur-[40px] -mr-10 -mt-10 pointer-events-none"></div>
          <div className="flex justify-between items-start mb-md">
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider flex items-center gap-xs">
              <span className="material-symbols-outlined text-signal-critical text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>error</span>Critical
            </span>
          </div>
          <div className="flex items-baseline gap-sm">
            <span className="font-hero text-hero text-text-primary leading-none">{criticalCount}</span>
            <span className="font-label-sm text-label-sm text-signal-critical bg-signal-critical/10 px-2 py-0.5 rounded flex items-center">
              <span className="material-symbols-outlined text-[14px]">arrow_upward</span> 1
            </span>
          </div>
        </div>
        <div className="bg-void-surface border border-outline-variant rounded p-md flex flex-col justify-between hover:border-signal-warning/50 transition-colors">
          <div className="flex justify-between items-start mb-md">
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider flex items-center gap-xs">
              <span className="material-symbols-outlined text-signal-warning text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>Warning
            </span>
          </div>
          <div className="flex items-baseline gap-sm">
            <span className="font-hero text-hero text-text-primary leading-none">{warnCount}</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant px-2 py-0.5 rounded flex items-center">
              <span className="material-symbols-outlined text-[14px]">horizontal_rule</span> 0
            </span>
          </div>
        </div>
        <div className="bg-void-surface border border-outline-variant rounded p-md flex flex-col justify-between hover:border-signal-info/50 transition-colors">
          <div className="flex justify-between items-start mb-md">
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider flex items-center gap-xs">
              <span className="material-symbols-outlined text-signal-info text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>info</span>Info
            </span>
          </div>
          <div className="flex items-baseline gap-sm">
            <span className="font-hero text-hero text-text-primary leading-none">45</span>
            <span className="font-label-sm text-label-sm text-signal-healthy bg-signal-healthy/10 px-2 py-0.5 rounded flex items-center">
              <span className="material-symbols-outlined text-[14px]">arrow_downward</span> 8
            </span>
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-lg flex-1">
        {/* Alerts Table */}
        <div className="xl:col-span-8 bg-void-surface border border-outline-variant rounded overflow-hidden flex flex-col">
          <div className="p-sm border-b border-outline-variant bg-void-elevated flex justify-between items-center">
            <div className="flex items-center gap-xs">
              <button onClick={() => setFilterMode('all')} className={`px-sm py-xs text-xs font-label-xs rounded border transition-colors ${filterMode === 'all' ? 'bg-void-raised border-secondary text-secondary' : 'bg-void-raised border-outline-variant text-text-primary hover:border-secondary'}`}>All Sources</button>
              <button onClick={() => setFilterMode('firing')} className={`px-sm py-xs text-xs font-label-xs rounded border transition-colors ${filterMode === 'firing' ? 'bg-signal-critical/20 border-signal-critical text-signal-critical' : 'bg-signal-critical/10 border-signal-critical/30 text-signal-critical'}`}>Firing ({firingCount})</button>
            </div>
            <button className="p-xs text-on-surface-variant hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-[20px]">filter_list</span>
            </button>
          </div>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-void-elevated border-b border-outline-variant">
                  {['Severity','Alert Name','Source','Duration','Status','Actions'].map((h, i) => (
                    <th key={h} className={`p-md font-label-sm text-label-sm text-on-surface-variant font-medium ${i === 5 ? 'text-right' : ''}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="font-body-base text-body-base">
                {displayedAlerts.map((alert, i) => (
                  <tr key={i} onClick={() => { setSelectedAlert(alert); if(alert.name === 'KubePodCrashLooping') navigate('/alerts/incident/1'); }}
                    className={`border-b border-outline-variant/30 transition-colors group cursor-pointer ${selectedAlert.name === alert.name ? 'bg-void-highlight/20 border-l-secondary' : ''} ${alert.critical ? 'border-l-4 border-l-signal-critical hover:bg-void-elevated/80' : alert.acked ? 'bg-void-elevated/30 hover:bg-void-elevated/50 border-l-4 border-l-transparent' : 'hover:bg-void-elevated/50 border-l-4 border-l-transparent'}`}
                  >
                    <td className="p-md">
                      <span className={`inline-flex items-center gap-xs px-2 py-0.5 rounded border font-label-xs text-label-xs uppercase tracking-widest ${alert.sevColor}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${alert.critical && !alert.acked ? 'bg-signal-critical shadow-[0_0_6px_rgba(255,59,59,0.8)]' : alert.acked ? 'bg-signal-info' : 'bg-signal-warning'}`}></span>
                        {alert.severity}
                      </span>
                    </td>
                    <td className="p-md font-medium text-text-primary">{alert.name}</td>
                    <td className="p-md font-label-sm text-text-code">{alert.source}</td>
                    <td className="p-md text-text-muted">{alert.duration}</td>
                    <td className="p-md">
                      <span className={`font-label-sm text-label-sm flex items-center gap-xs ${alert.statusColor}`}>
                        <span className="material-symbols-outlined text-[16px]">{alert.acked ? 'verified' : 'local_fire_department'}</span>
                        {alert.status}
                      </span>
                    </td>
                    <td className="p-md text-right flex justify-end gap-xs opacity-80 group-hover:opacity-100">
                      {!alert.acked && (
                        <button onClick={(e) => handleAck(e, i)} className="p-1 rounded bg-void-raised border border-outline-variant text-on-surface-variant hover:text-signal-neutral hover:border-signal-neutral" title="Acknowledge">
                          <span className="material-symbols-outlined text-[18px]">done</span>
                        </button>
                      )}
                      <button onClick={(e) => e.stopPropagation()} className="p-1 rounded bg-void-raised border border-outline-variant text-on-surface-variant hover:text-secondary hover:border-secondary" title="View Logs">
                        <span className="material-symbols-outlined text-[18px]">plagiarism</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Side Panel */}
        <div className="xl:col-span-4 flex flex-col gap-md">
          <div className="bg-void-surface border border-outline-variant rounded p-md flex flex-col gap-md">
            <div className="flex items-center gap-sm border-b border-outline-variant pb-sm">
              <span className="material-symbols-outlined text-text-muted">troubleshoot</span>
              <h3 className="font-headline-xl text-headline-xl text-text-primary">Alert Context</h3>
            </div>
            <div className="flex flex-col gap-xs">
              <span className="font-label-xs text-label-xs text-on-surface-variant uppercase">Selected Alert</span>
              <span className="font-body-base text-text-primary">{selectedAlert.name}</span>
            </div>
            <div className="flex flex-col gap-xs">
              <span className="font-label-xs text-label-xs text-on-surface-variant uppercase">AI Diagnosis Confidence</span>
              <div className="flex items-center gap-sm">
                <div className="h-2 w-full bg-void-raised rounded-full overflow-hidden border border-outline-variant">
                  <div className="h-full bg-secondary w-[85%]"></div>
                </div>
                <span className="font-label-sm text-secondary">85%</span>
              </div>
              <p className="font-label-sm text-text-muted mt-1 leading-tight">
                {selectedAlert.name === 'KubePodCrashLooping' ? 'Likely OOMKilled event due to memory leak in latest deployment.' : 'No active context derived from trace events yet.'}
              </p>
            </div>
          </div>

          {/* Rule Definition */}
          <div className="bg-void-surface border border-outline-variant rounded flex flex-col flex-1 overflow-hidden">
            <div className="bg-void-elevated border-b border-outline-variant px-md py-sm flex justify-between items-center">
              <span className="font-label-sm text-label-sm text-text-primary flex items-center gap-xs">
                <span className="material-symbols-outlined text-[16px]">code</span>Rule Definition
              </span>
              <button className="text-on-surface-variant hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-[16px]">content_copy</span>
              </button>
            </div>
            <div className="p-md bg-void-abyss flex-1 overflow-auto">
              <pre className="font-label-sm text-[12px] leading-relaxed text-text-muted">
{`\x1b[0m`}<span className="text-secondary">apiVersion:</span>{` `}<span className="text-signal-info">monitoring.coreos.com/v1</span>{`
`}<span className="text-secondary">kind:</span>{` `}<span className="text-signal-info">PrometheusRule</span>{`
`}<span className="text-secondary">metadata:</span>{`
  `}<span className="text-secondary">name:</span>{` `}<span className="text-text-primary">kubernetes-apps</span>{`
`}<span className="text-secondary">spec:</span>{`
  `}<span className="text-secondary">groups:</span>{`
  - `}<span className="text-secondary">name:</span>{` `}<span className="text-text-primary">kubernetes-apps</span>{`
    `}<span className="text-secondary">rules:</span>{`
    - `}<span className="text-secondary">alert:</span>{` `}<span className="text-signal-critical">KubePodCrashLooping</span>{`
      `}<span className="text-secondary">for:</span>{` `}<span className="text-text-primary">15m</span>{`
      `}<span className="text-secondary">labels:</span>{`
        `}<span className="text-secondary">severity:</span>{` `}<span className="text-signal-critical">critical</span></pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
