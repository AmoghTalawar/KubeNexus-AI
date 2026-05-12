

const podRows = [
  { name: 'payment-gateway-deployment-6b798c4f9-xj8k2', ns: 'payment-gateway', cpu: '142%', mem: '88%', score: 94, scoreW: '94%', scoreColor: '#FF3B3B', status: 'CrashLoopBackOff', statusColor: '#FF3B3B' },
  { name: 'auth-service-5cfdf776c5-92mqb', ns: 'auth-service', cpu: '65%', mem: '92%', score: 68, scoreW: '68%', scoreColor: '#FF8C00', status: 'Running', statusColor: '#FF8C00' },
  { name: 'frontend-app-84b8d4f48b-7vjxl', ns: 'default', cpu: '12%', mem: '24%', score: 12, scoreW: '12%', scoreColor: '#00E5C4', status: 'Running', statusColor: '#00E5C4' },
  { name: 'redis-cache-master-0', ns: 'kube-system', cpu: '45%', mem: '60%', score: 28, scoreW: '28%', scoreColor: '#00E5C4', status: 'Running', statusColor: '#00E5C4' },
];

export default function LivePodResources() {
  return (
    <main className="flex-1 max-w-[1600px] mx-auto p-6 overflow-y-auto">
      <div className="mb-8">
        <h1 className="font-['IBM_Plex_Mono'] text-2xl text-[#F0F6FF] mb-1">Pod Resources &amp; Anomalies</h1>
        <p className="text-[#4A6280]">Real-time inference detecting deviations from historical resource baselines.</p>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4 bg-[#0F2240] p-4 rounded-lg border border-[rgba(62,72,80,0.3)]">
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="relative flex-grow md:w-64">
            <span className="material-symbols-outlined absolute left-2 top-1/2 -translate-y-1/2 text-[#4A6280] text-[18px]">search</span>
            <input className="w-full bg-[#040D18] border border-[rgba(62,72,80,1)] rounded px-8 py-1.5 text-sm text-[#F0F6FF] placeholder:text-[#4A6280] focus:border-[#74ffe1] focus:ring-1 focus:ring-[#74ffe1] focus:outline-none font-['IBM_Plex_Mono']" placeholder="Search pods..." />
          </div>
          <select className="bg-[#040D18] border border-[rgba(62,72,80,1)] rounded px-3 py-1.5 text-sm text-[#F0F6FF] focus:border-[#74ffe1] focus:outline-none font-['IBM_Plex_Mono'] appearance-none">
            <option>All Namespaces</option>
            <option>kube-system</option>
            <option>payment-gateway</option>
            <option>auth-service</option>
          </select>
          <select className="bg-[#040D18] border border-[rgba(62,72,80,1)] rounded px-3 py-1.5 text-sm text-[#F0F6FF] focus:border-[#74ffe1] focus:outline-none font-['IBM_Plex_Mono'] appearance-none">
            <option>All Statuses</option>
            <option>Running</option>
            <option>CrashLoopBackOff</option>
            <option>Pending</option>
          </select>
          <button className="text-sm text-[#4A6280] hover:text-[#F0F6FF] transition-colors px-2 py-1.5">Clear Filters</button>
        </div>
        <button className="flex items-center gap-1 bg-[#152B4E] border border-[rgba(62,72,80,1)] hover:border-[#74ffe1] text-[#F0F6FF] px-4 py-1.5 rounded transition-colors text-sm">
          <span className="material-symbols-outlined text-[18px]">download</span>
          Export CSV
        </button>
      </div>

      {/* Data Table */}
      <div className="bg-[#0F2240] border border-[rgba(62,72,80,0.5)] rounded-lg overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[rgba(62,72,80,0.5)] bg-[#070F1C]">
                <th className="p-4 text-xs text-[#4A6280] uppercase tracking-wider">Pod Name</th>
                <th className="p-4 text-xs text-[#4A6280] uppercase tracking-wider">Namespace</th>
                <th className="p-4 text-xs text-[#4A6280] uppercase tracking-wider">CPU %</th>
                <th className="p-4 text-xs text-[#4A6280] uppercase tracking-wider">Memory %</th>
                <th className="p-4 text-xs text-[#4A6280] uppercase tracking-wider">Anomaly Score</th>
                <th className="p-4 text-xs text-[#4A6280] uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="font-['IBM_Plex_Mono'] text-sm">
              {podRows.map((row, i) => (
                <tr key={i} className={`border-b border-[rgba(62,72,80,0.3)] hover:bg-[rgba(28,54,96,0.3)] transition-colors group relative cursor-pointer ${i % 2 === 1 ? 'bg-[#0C1A2E]' : ''}`}>
                  <td className="p-4 relative">
                    <div className="absolute left-0 top-0 bottom-0 w-[2px] hidden group-hover:block" style={{ backgroundColor: row.scoreColor }}></div>
                    <span className="text-[#74ffe1] font-bold truncate max-w-[200px] block">{row.name}</span>
                  </td>
                  <td className="p-4 text-[#4A6280]">{row.ns}</td>
                  <td className="p-4" style={{ color: row.score > 80 ? '#FF3B3B' : '#dee3e9', fontWeight: row.score > 80 ? 'bold' : 'normal' }}>{row.cpu}</td>
                  <td className="p-4" style={{ color: row.score > 60 && row.score <= 80 ? '#FF8C00' : '#dee3e9', fontWeight: row.score > 60 ? 'bold' : 'normal' }}>{row.mem}</td>
                  <td className="p-4 w-64">
                    <div className="flex items-center gap-2">
                      <span className="font-bold w-8 text-right" style={{ color: row.scoreColor }}>{row.score}</span>
                      <div className="flex-grow h-1.5 bg-[#040D18] rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: row.scoreW, backgroundColor: row.scoreColor, boxShadow: row.score > 80 ? '0 0 8px rgba(255,59,59,0.6)' : 'none' }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded border text-xs"
                      style={{ borderColor: `${row.statusColor}4D`, backgroundColor: `${row.statusColor}1A`, color: row.statusColor }}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
