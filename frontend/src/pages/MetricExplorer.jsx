import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useChartDataStream } from '../hooks/useMetricsStream';

const initialChartData = [
  { time: '10:00', coredns: 0.15, apiserver: 0.08, proxy: 0.02 },
  { time: '10:05', coredns: 0.18, apiserver: 0.09, proxy: 0.02 },
  { time: '10:10', coredns: 0.22, apiserver: 0.10, proxy: 0.03 },
  { time: '10:15', coredns: 0.28, apiserver: 0.12, proxy: 0.04 },
  { time: '10:20', coredns: 0.35, apiserver: 0.14, proxy: 0.04 },
  { time: '10:25', coredns: 0.38, apiserver: 0.15, proxy: 0.05 },
  { time: '10:30', coredns: 0.42, apiserver: 0.18, proxy: 0.05 },
  { time: '10:35', coredns: 0.40, apiserver: 0.17, proxy: 0.05 },
  { time: '10:40', coredns: 0.43, apiserver: 0.19, proxy: 0.05 },
  { time: '10:45', coredns: 0.41, apiserver: 0.18, proxy: 0.05 },
  { time: '10:50', coredns: 0.44, apiserver: 0.19, proxy: 0.05 },
  { time: '11:00', coredns: 0.42, apiserver: 0.18, proxy: 0.05 },
];

const metricsList = [
  'container_cpu_usage_seconds_total',
  'container_memory_usage_bytes',
  'kube_pod_status_phase',
  'kube_node_status_condition',
  'rest_client_requests_total',
  'http_requests_total',
  'go_gc_duration_seconds',
];

const tableData = [
  { label: 'coredns-5d78c9869d-abcde', color: '#74ffe1', value: '0.421' },
  { label: 'kube-apiserver-us-east-1', color: '#89ceff', value: '0.184' },
  { label: 'kube-proxy-8z9xj', color: '#ffb86e', value: '0.052' },
];

export default function MetricExplorer() {
  const [query, setQuery] = useState('sum(rate(container_cpu_usage_seconds_total{namespace="kube-system"}[5m])) by (pod)');
  const liveChartData = useChartDataStream(initialChartData);

  return (
    <main className="flex-1 overflow-y-auto p-6 max-w-[1600px] mx-auto w-full flex flex-col gap-6">
      {/* Header */}
      <header className="flex justify-between items-end">
        <div>
          <h1 className="font-['IBM_Plex_Mono'] text-2xl text-[#F0F6FF] mb-1">Metric Explorer</h1>
          <p className="text-[#4A6280] text-[15px]">Query and visualize time-series telemetry data.</p>
        </div>
        <div className="flex gap-4">
          <button className="bg-[#152B4E] border border-[rgba(62,72,80,1)] text-[#F0F6FF] px-4 py-2 rounded hover:border-[#74ffe1] transition-colors text-sm flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]">history</span> History
          </button>
          <button className="bg-[#74ffe1] text-[#00382e] px-4 py-2 rounded text-sm font-bold hover:bg-[#41fddb] transition-colors flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]">save</span> Save Query
          </button>
        </div>
      </header>

      {/* Query Builder */}
      <section className="bg-[#0F2240] border border-[rgba(62,72,80,1)] rounded-lg p-4 flex flex-col gap-3 shadow-sm">
        <div className="flex justify-between items-center mb-1">
          <div className="flex items-center gap-3">
            <span className="bg-[rgba(137,206,255,0.2)] text-[#89ceff] px-2 py-1 rounded text-xs border border-[rgba(137,206,255,0.3)]">PromQL</span>
            <span className="text-[#4A6280] text-sm">Query 1</span>
          </div>
          <div className="flex items-center gap-4">
            <select className="bg-[#070F1C] border border-[rgba(62,72,80,1)] rounded text-[#dee3e9] py-1 pl-2 pr-6 text-sm focus:border-[#74ffe1] focus:ring-0 outline-none">
              <option>Last 1 hour</option>
              <option>Last 6 hours</option>
              <option>Last 24 hours</option>
            </select>
            <select className="bg-[#070F1C] border border-[rgba(62,72,80,1)] rounded text-[#dee3e9] py-1 pl-2 pr-6 text-sm focus:border-[#74ffe1] focus:ring-0 outline-none">
              <option>Step: Auto</option>
              <option>Step: 15s</option>
              <option>Step: 1m</option>
            </select>
            <button className="text-[#bec8d2] hover:text-[#ffb4ab] transition-colors">
              <span className="material-symbols-outlined text-[18px]">delete</span>
            </button>
          </div>
        </div>
        <div className="bg-[#070F1C] border border-[rgba(62,72,80,1)] rounded p-3 font-['IBM_Plex_Mono'] text-sm focus-within:border-[#74ffe1] focus-within:ring-1 focus-within:ring-[#74ffe1] transition-all">
          <textarea
            className="w-full bg-transparent border-none text-[#7DD3FC] focus:ring-0 outline-none resize-none text-sm"
            value={query}
            onChange={e => setQuery(e.target.value)}
            rows={2}
          />
        </div>
        <div className="flex justify-end mt-2">
          <button className="bg-[rgba(116,255,225,0.1)] text-[#74ffe1] border border-[rgba(116,255,225,0.5)] px-12 py-2 rounded text-sm font-bold hover:bg-[#74ffe1] hover:text-[#00382e] transition-colors flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]">play_arrow</span> Run Query
          </button>
        </div>
      </section>

      <div className="flex gap-6 flex-1 min-h-0">
        {/* Chart Area */}
        <div className="flex-1 bg-[#0F2240] border border-[rgba(62,72,80,1)] rounded-lg p-4 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[#F0F6FF] font-medium">CPU Usage (cores)</h3>
            <div className="flex gap-2">
              <button className="p-1 bg-[#152B4E] border border-[rgba(62,72,80,1)] rounded text-[#4A6280] hover:text-[#74ffe1] transition-colors">
                <span className="material-symbols-outlined text-[18px]">show_chart</span>
              </button>
              <button className="p-1 bg-[#070F1C] border border-[rgba(62,72,80,1)] rounded text-[#4A6280] hover:text-[#74ffe1] transition-colors">
                <span className="material-symbols-outlined text-[18px]">bar_chart</span>
              </button>
            </div>
          </div>

          {/* Recharts Line Chart */}
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={liveChartData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(62,72,80,0.5)" />
                <XAxis dataKey="time" tick={{ fill: '#4A6280', fontSize: 11, fontFamily: 'IBM Plex Mono' }} axisLine={{ stroke: 'rgba(62,72,80,1)' }} tickLine={false} />
                <YAxis tick={{ fill: '#4A6280', fontSize: 11, fontFamily: 'IBM Plex Mono' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F2240', border: '1px solid rgba(62,72,80,1)', borderRadius: '4px', fontFamily: 'IBM Plex Mono', fontSize: '12px' }}
                  labelStyle={{ color: '#74ffe1' }}
                  itemStyle={{ color: '#dee3e9' }}
                />
                <Line type="monotone" dataKey="coredns" stroke="#74ffe1" strokeWidth={2} dot={false} name="coredns" />
                <Line type="monotone" dataKey="apiserver" stroke="#89ceff" strokeWidth={2} dot={false} name="apiserver" />
                <Line type="monotone" dataKey="proxy" stroke="#ffb86e" strokeWidth={2} dot={false} name="proxy" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Legend Table */}
          <div className="mt-4 border border-[rgba(62,72,80,1)] rounded overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#152B4E] text-[#4A6280] border-b border-[rgba(62,72,80,1)]">
                <tr>
                  <th className="py-1 px-3 font-medium">Metric</th>
                  <th className="py-1 px-3 font-medium text-right">Value</th>
                </tr>
              </thead>
              <tbody>
                {tableData.map((row, i) => (
                  <tr key={i} className={`border-b border-[rgba(62,72,80,0.3)] hover:bg-[#0C1A2E] transition-colors group ${i % 2 === 1 ? 'bg-[rgba(12,26,46,0.5)]' : ''}`}>
                    <td className="py-1 px-3 flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: row.color }}></div>
                      <span className="text-[#dee3e9] text-xs font-['IBM_Plex_Mono']">{row.label}</span>
                    </td>
                    <td className="py-1 px-3 text-right font-['IBM_Plex_Mono'] text-[#F0F6FF] group-hover:text-[#74ffe1]">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Metrics Discovery Sidebar */}
        <div className="w-80 bg-[#0F2240] border border-[rgba(62,72,80,1)] rounded-lg flex flex-col shrink-0">
          <div className="p-4 border-b border-[rgba(62,72,80,1)]">
            <h3 className="text-[#F0F6FF] font-medium mb-3">Metrics Explorer</h3>
            <div className="relative w-full">
              <span className="material-symbols-outlined absolute left-2 top-1/2 -translate-y-1/2 text-[#bec8d2] text-[16px]">search</span>
              <input className="w-full bg-[#070F1C] border border-[rgba(62,72,80,1)] rounded text-[#dee3e9] pl-8 pr-3 py-1 text-sm focus:border-[#74ffe1] focus:ring-1 focus:ring-[#74ffe1] outline-none placeholder:text-[#bec8d2]" placeholder="Filter metrics..." />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-1">
            <ul className="flex flex-col gap-1 text-sm">
              {metricsList.map((m, i) => (
                <li key={i} className={`px-3 py-2 hover:bg-[#152B4E] rounded cursor-pointer flex items-center justify-between group ${i === 0 ? 'text-[#F0F6FF]' : 'text-[#4A6280]'}`}>
                  <span className="truncate font-['IBM_Plex_Mono'] text-xs">{m}</span>
                  <span className="material-symbols-outlined text-[#4A6280] opacity-0 group-hover:opacity-100 transition-opacity text-[14px]">add_circle</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
