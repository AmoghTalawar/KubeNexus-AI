import { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const graphData = {
  nodes: [
    { id: 'student-portal', label: 'student-portal-7d9f8c', status: 'critical' },
    { id: 'payment-gateway', label: 'payment-gateway', status: 'warning' },
    { id: 'auth-service', label: 'auth-service', status: 'healthy' },
    { id: 'user-db', label: 'user-db', status: 'healthy' },
    { id: 'message-queue', label: 'message-queue', status: 'warning' },
  ],
  links: [
    { source: 'student-portal', target: 'payment-gateway', confidence: 0.7 },
    { source: 'student-portal', target: 'auth-service', confidence: 0.9 },
    { source: 'student-portal', target: 'user-db', confidence: 0.4 },
    { source: 'student-portal', target: 'message-queue', confidence: 0.8 },
  ]
};

function D3Graph({ data }) {
  const svgRef = useRef(null);
  useEffect(() => {
    if (!data || !svgRef.current) return;
    const width = svgRef.current.clientWidth || 800;
    const height = svgRef.current.clientHeight || 500;
    d3.select(svgRef.current).selectAll('*').remove();
    
    // Add grid pattern for network engineering feel
    const svg = d3.select(svgRef.current)
      .attr('width', '100%')
      .attr('height', '100%')
      .attr('viewBox', [0, 0, width, height]);

    const g = svg.append('g');
    svg.call(d3.zoom().scaleExtent([0.1, 4]).on('zoom', (e) => g.attr('transform', e.transform)));

    const sim = d3.forceSimulation(data.nodes)
      .force('link', d3.forceLink(data.links).id(d => d.id).distance(220))
      .force('charge', d3.forceManyBody().strength(-800))
      .force('center', d3.forceCenter(width / 2, height / 2));

    const colorMap = { critical: '#FF3B3B', warning: '#FF8C00', healthy: '#00E5C4' };
    
    // Functional edge animation
    const link = g.append('g').selectAll('line').data(data.links).join('line')
      .attr('stroke', d => d.confidence > 0.7 ? '#89ceff' : '#3e4850')
      .attr('stroke-opacity', 0.6)
      .attr('stroke-width', d => Math.max(1, d.confidence * 2))
      .attr('class', d => d.confidence > 0.7 ? 'edge-pulse' : '');

    const node = g.append('g').selectAll('g').data(data.nodes).join('g').call(drag(sim));

    // Outer glow for incidents
    node.append('circle')
      .attr('r', 32)
      .attr('fill', 'none')
      .attr('stroke', d => d.status !== 'healthy' ? colorMap[d.status] : 'none')
      .attr('stroke-width', 1)
      .attr('stroke-opacity', 0.3)
      .attr('class', d => d.status === 'critical' ? 'animate-pulse' : '');

    // Inner node
    node.append('rect')
      .attr('x', -24)
      .attr('y', -24)
      .attr('width', 48)
      .attr('height', 48)
      .attr('rx', 8)
      .attr('fill', '#0C1A2E')
      .attr('stroke', d => colorMap[d.status])
      .attr('stroke-width', 2);

    // Icon inside node
    node.append('text')
      .attr('class', 'material-symbols-outlined')
      .attr('text-anchor', 'middle')
      .attr('dy', 6)
      .attr('fill', d => colorMap[d.status])
      .style('font-size', '20px')
      .text(d => d.status === 'critical' ? 'warning' : 'dns');

    // Label background tag
    node.append('rect')
      .attr('x', d => -(d.label.length * 6 + 16) / 2)
      .attr('y', 32)
      .attr('width', d => d.label.length * 6 + 16)
      .attr('height', 22)
      .attr('rx', 4)
      .attr('fill', '#040D18')
      .attr('stroke', '#3e4850')
      .attr('stroke-width', 1);

    // Label text
    node.append('text')
      .attr('dy', 47)
      .attr('text-anchor', 'middle')
      .attr('fill', '#dee3e9')
      .style('font-family', 'IBM Plex Mono, monospace')
      .style('font-size', '11px')
      .style('font-weight', '500')
      .text(d => d.label);

    sim.on('tick', () => {
      link.attr('x1', d => d.source.x).attr('y1', d => d.source.y)
          .attr('x2', d => d.target.x).attr('y2', d => d.target.y);
      node.attr('transform', d => `translate(${d.x},${d.y})`);
    });

    function drag(sim) {
      return d3.drag()
        .on('start', (e) => { if (!e.active) sim.alphaTarget(0.3).restart(); e.subject.fx = e.subject.x; e.subject.fy = e.subject.y; })
        .on('drag', (e) => { e.subject.fx = e.x; e.subject.fy = e.y; })
        .on('end', (e) => { if (!e.active) sim.alphaTarget(0); e.subject.fx = null; e.subject.fy = null; });
    }
  }, [data]);

  return <svg ref={svgRef} style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }} />;
}

export default function DependencyGraph() {
  return (
    <main className="flex-1 relative overflow-hidden bg-[#070F1C]">
      {/* Dot grid background */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>

      {/* Zoom Controls */}
      <div className="absolute top-6 right-6 z-20 flex flex-col gap-2">
        <div className="bg-[#0F2240] border border-[rgba(62,72,80,1)] rounded flex flex-col shadow-sm">
          <button className="w-10 h-10 flex items-center justify-center text-[#94B0CC] hover:text-[#74ffe1] hover:bg-[#152B4E] transition-colors border-b border-[rgba(62,72,80,1)]">
            <span className="material-symbols-outlined">add</span>
          </button>
          <button className="w-10 h-10 flex items-center justify-center text-[#94B0CC] hover:text-[#74ffe1] hover:bg-[#152B4E] transition-colors">
            <span className="material-symbols-outlined">remove</span>
          </button>
        </div>
        <button className="w-10 h-10 bg-[#0F2240] border border-[rgba(62,72,80,1)] rounded flex items-center justify-center text-[#94B0CC] hover:text-[#74ffe1] hover:bg-[#152B4E] shadow-sm transition-colors" title="Reset View">
          <span className="material-symbols-outlined">center_focus_strong</span>
        </button>
      </div>

      {/* D3 Graph */}
      <div className="absolute inset-0">
        <D3Graph data={graphData} />
      </div>

      {/* Detail Panel */}
      <div className="absolute bottom-6 left-6 z-20 w-80 bg-[#0F2240] border border-[rgba(62,72,80,1)] rounded-lg p-4 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#FF3B3B] text-[18px]">error</span>
            <h3 className="font-['IBM_Plex_Mono'] text-[#FF3B3B] text-sm font-semibold">CRITICAL_ANOMALY</h3>
          </div>
          <button className="text-[#4A6280] hover:text-[#dee3e9] transition-colors">
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <div className="space-y-3 mb-4">
          <div>
            <div className="text-xs text-[#4A6280] mb-1">Target Resource</div>
            <div className="font-['IBM_Plex_Mono'] text-[#dee3e9] text-sm break-all">pod/student-portal-7d9f8c</div>
            <div className="flex gap-2 mt-1.5">
              <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#89ceff] bg-[rgba(137,206,255,0.1)] px-1.5 py-0.5 rounded border border-[rgba(137,206,255,0.2)]">ns: default</span>
              <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#ffb86e] bg-[rgba(255,184,110,0.1)] px-1.5 py-0.5 rounded border border-[rgba(255,184,110,0.2)]">restarts: 12</span>
              <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#00E5C4] bg-[rgba(0,229,196,0.1)] px-1.5 py-0.5 rounded border border-[rgba(0,229,196,0.2)]">up: 2m 14s</span>
            </div>
          </div>
          
          <div>
            <div className="text-xs text-[#4A6280] mb-1">AI Confidence Score</div>
            <div className="text-[#FF3B3B] font-bold text-sm">98.4% — High Certainty</div>
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs text-[#4A6280]">
            <span className="font-['IBM_Plex_Mono']">CPU Saturation</span>
            <span className="text-[#FF3B3B] font-['IBM_Plex_Mono']">99.9%</span>
          </div>
          <div className="w-full bg-[#040D18] h-1.5 rounded overflow-hidden">
            <div className="bg-[#FF3B3B] h-full animate-pulse" style={{ width: '99.9%' }}></div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[rgba(62,72,80,1)] flex gap-2">
          <button className="flex-1 bg-[#152B4E] border border-[rgba(62,72,80,1)] text-[#dee3e9] text-xs py-1.5 rounded hover:border-[#74ffe1] transition-colors font-medium">
            View Logs
          </button>
          <button className="flex-1 bg-[#FF3B3B] text-[#040D18] font-bold text-xs py-1.5 rounded hover:bg-[#ff5555] transition-colors">
            Isolate Pod
          </button>
        </div>
      </div>
    </main>
  );
}
