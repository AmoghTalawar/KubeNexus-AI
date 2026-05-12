

const deployments = [
  {
    name: 'auth-service-api',
    ns: 'identity-core',
    version: 'v2.14.0',
    status: 'healthy',
    statusColor: '#00E5C4',
    pods: '12/12',
    cpu: '45%',
    mem: '2.1GB',
    uptime: '14d 2h',
    sparkHeights: [40,45,35,50,48,60,55,40,42,38],
    sparkColor: '#00E5C4',
  },
  {
    name: 'payment-gateway',
    ns: 'finance-ops',
    version: 'Canary 25%',
    status: 'warning',
    statusColor: '#FF8C00',
    pods: '4/16',
    errRate: '0.02%',
    latency: '142ms',
    rollTime: '4m 12s',
    canary: true,
    sparkColor: '#FF8C00',
  },
  {
    name: 'inventory-indexer',
    ns: 'data-pipeline',
    version: 'v1.0.9',
    status: 'healthy',
    statusColor: '#00E5C4',
    pods: '8/8',
    cpu: '78%',
    mem: '4.8GB',
    queue: '0',
    sparkHeights: [60,65,70,80,85,75,60,65,70,78],
    sparkColor: '#00E5C4',
  },
  {
    name: 'cache-redis-cluster',
    ns: 'infra-core',
    version: 'CrashLoopBackOff',
    status: 'critical',
    statusColor: '#FF3B3B',
    pods: '2/6',
    restarts: '42',
    oomKills: '12',
    since: '12m',
    sparkHeights: [80,85,80,90,20,15,25,10,5,0],
    sparkColor: null,
  },
];

export default function DeploymentManagement() {
  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="max-w-[1600px] mx-auto">
        {/* Page Header */}
        <div className="flex justify-between items-end mb-8 border-b border-[rgba(62,72,80,1)] pb-4">
          <div>
            <h1 className="font-['IBM_Plex_Mono'] text-xl text-[#F0F6FF] mb-1">Deployments</h1>
            <p className="text-[#4A6280] text-[15px]">Manage and monitor active fleet rolls across namespaces.</p>
          </div>
          <div className="flex gap-2">
            <button className="bg-[#0F2240] border border-[rgba(62,72,80,1)] text-[#94B0CC] hover:text-[#89ceff] hover:border-[#89ceff] text-sm py-1 px-4 rounded transition-colors">Filter</button>
            <button className="bg-[#0F2240] border border-[rgba(62,72,80,1)] text-[#94B0CC] hover:text-[#89ceff] hover:border-[#89ceff] text-sm py-1 px-4 rounded transition-colors">Sort</button>
          </div>
        </div>

        {/* Deployments Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {deployments.map((dep, i) => (
            <div
              key={i}
              className={`bg-[#0F2240] rounded-lg p-4 flex flex-col gap-4 relative overflow-hidden group transition-colors ${
                dep.status === 'critical'
                  ? 'border border-x border-t border-[rgba(62,72,80,0.06)] border-b-[3px] border-b-[#FF3B3B]'
                  : dep.status === 'warning'
                  ? 'border border-[rgba(62,72,80,0.06)] hover:border-[#FF8C00]'
                  : 'border border-[rgba(62,72,80,0.06)] hover:border-[#89ceff]'
              }`}
            >
              {/* Glow Background */}
              <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl pointer-events-none group-hover:opacity-100 transition-opacity"
                style={{ backgroundColor: dep.statusColor, opacity: dep.status === 'critical' ? 0.08 : 0.03 }}>
              </div>

              {/* Card Header */}
              <div className="flex justify-between items-start z-10">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full" style={{
                      backgroundColor: dep.statusColor,
                      boxShadow: `0 0 8px ${dep.statusColor}80`,
                      animation: dep.status === 'critical' || dep.status === 'warning' ? 'pulse 2s infinite' : 'none'
                    }}></span>
                    <h3 className="text-sm text-[#F0F6FF] font-bold">{dep.name}</h3>
                  </div>
                  <p className="text-xs text-[#4A6280] uppercase tracking-wider">ns: {dep.ns}</p>
                </div>
                <div>
                  {dep.status === 'critical' ? (
                    <span className="bg-[#93000a] text-[#ffdad6] border border-[#FF3B3B] text-xs px-2 py-1 rounded-full flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">error</span>
                      CrashLoopBackOff
                    </span>
                  ) : dep.canary ? (
                    <span className="bg-[#152B4E] border border-[rgba(255,140,0,0.5)] text-[#FF8C00] text-xs px-2 py-1 rounded-full flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">sync</span>
                      Canary 25%
                    </span>
                  ) : (
                    <span className="bg-[#152B4E] border border-[rgba(0,229,196,0.3)] text-[#00E5C4] text-xs px-2 py-1 rounded-full">{dep.version}</span>
                  )}
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-4 gap-3 z-10 mt-2">
                {dep.status === 'critical' ? (
                  <>
                    <div className="flex flex-col"><span className="text-xs text-[#4A6280]">Pods</span><span className="text-sm text-[#FF3B3B] font-bold">{dep.pods}</span></div>
                    <div className="flex flex-col"><span className="text-xs text-[#4A6280]">Restarts</span><span className="text-sm text-[#FF3B3B]">{dep.restarts}</span></div>
                    <div className="flex flex-col"><span className="text-xs text-[#4A6280]">OOM Kills</span><span className="text-sm text-[#F0F6FF]">{dep.oomKills}</span></div>
                    <div className="flex flex-col"><span className="text-xs text-[#4A6280]">Since</span><span className="text-sm text-[#F0F6FF]">{dep.since}</span></div>
                  </>
                ) : dep.canary ? (
                  <>
                    <div className="flex flex-col"><span className="text-xs text-[#4A6280]">Pods</span><span className="text-sm text-[#FF8C00]">{dep.pods}</span></div>
                    <div className="flex flex-col"><span className="text-xs text-[#4A6280]">Err Rate</span><span className="text-sm text-[#F0F6FF]">{dep.errRate}</span></div>
                    <div className="flex flex-col"><span className="text-xs text-[#4A6280]">Latency</span><span className="text-sm text-[#FF8C00]">{dep.latency}</span></div>
                    <div className="flex flex-col"><span className="text-xs text-[#4A6280]">Roll Time</span><span className="text-sm text-[#F0F6FF]">{dep.rollTime}</span></div>
                  </>
                ) : (
                  <>
                    <div className="flex flex-col"><span className="text-xs text-[#4A6280]">Pods</span><span className="text-sm text-[#F0F6FF]">{dep.pods}</span></div>
                    <div className="flex flex-col"><span className="text-xs text-[#4A6280]">CPU</span><span className="text-sm text-[#F0F6FF]">{dep.cpu}</span></div>
                    <div className="flex flex-col"><span className="text-xs text-[#4A6280]">Mem</span><span className="text-sm text-[#F0F6FF]">{dep.mem}</span></div>
                    <div className="flex flex-col"><span className="text-xs text-[#4A6280]">{dep.uptime ? 'Uptime' : 'Queue'}</span><span className="text-sm text-[#F0F6FF]">{dep.uptime || dep.queue}</span></div>
                  </>
                )}
              </div>

              {/* Sparkline or Progress Bar */}
              {dep.canary ? (
                <div className="w-full bg-[#070F1C] h-2 rounded-full mt-auto mb-2 overflow-hidden border border-[rgba(62,72,80,1)] z-10">
                  <div className="bg-[#FF8C00] h-full w-1/4"></div>
                </div>
              ) : (
                <div className="h-12 w-full mt-auto z-10 flex items-end gap-[2px] opacity-70">
                  {(dep.sparkHeights || [40,50,45,60,55,70,65,50,55,60]).map((h, j) => (
                    <div key={j} className="flex-1 rounded-t-sm" style={{
                      height: `${h}%`,
                      backgroundColor: dep.status === 'critical'
                        ? (j < 4 ? 'rgba(0,229,196,0.3)' : 'rgba(255,59,59,0.6)')
                        : `${dep.sparkColor}33`
                    }}></div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
