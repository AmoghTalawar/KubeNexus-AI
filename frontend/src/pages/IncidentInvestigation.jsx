

export default function IncidentInvestigation() {
  return (
    <div className="flex-1 overflow-y-auto p-lg">
      <div className="max-w-[1600px] mx-auto w-full flex flex-col gap-lg">
        {/* War Room Header */}
        <div className="flex justify-between items-end border-b border-outline-variant pb-md">
          <div>
            <div className="flex items-center gap-sm mb-xs">
              <span className="px-sm py-xs bg-error-container text-on-error-container font-label-xs text-label-xs rounded border border-signal-critical">SEV-1 ACTIVE</span>
              <span className="font-label-sm text-label-sm text-text-muted">ID: INC-7A9B-44X</span>
            </div>
            <h1 className="font-headline-2xl text-headline-2xl text-text-primary">Cascading Payment Gateway Failure</h1>
          </div>
          <div className="text-right flex items-center gap-sm">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-signal-critical opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-signal-critical"></span>
            </span>
            <span className="font-label-sm text-label-sm text-signal-critical">T-MINUS 12m 40s to SLA Breach</span>
          </div>
        </div>

        {/* Main Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg">
          {/* Left Column (Span 8) */}
          <div className="lg:col-span-8 flex flex-col gap-lg">
            {/* AI Verdict Card */}
            <div className="bg-void-surface rounded-lg p-lg border border-outline-variant border-b-[3px] border-b-signal-critical shadow-[0_0_20px_rgba(255,59,59,0.1)] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-signal-critical opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
              <div className="flex items-start justify-between mb-md relative z-10">
                <div className="flex items-center gap-sm">
                  <span className="material-symbols-outlined text-signal-critical text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>psychology_alt</span>
                  <h3 className="font-headline-xl text-headline-xl text-text-primary">Nexus AI Verdict</h3>
                </div>
                <div className="text-right">
                  <span className="font-display text-display text-signal-critical leading-none">94<span className="text-headline-2xl">%</span></span>
                  <p className="font-label-xs text-label-xs text-text-muted uppercase tracking-widest mt-xs">Confidence Score</p>
                </div>
              </div>
              <p className="font-body-lg text-body-lg text-on-surface mb-lg max-w-3xl relative z-10">
                High probability of root cause identified in{' '}
                <span className="font-label-sm bg-void-elevated px-xs py-1 rounded text-text-code border border-outline-variant">pod/payment-svc-xyz123</span>.
                {' '}Memory leak leading to OOMKilled status has triggered cascading connection timeouts across dependent auth and ledger services.
              </p>
              <div className="grid grid-cols-3 gap-md border-t border-outline-variant pt-md relative z-10">
                <div>
                  <span className="font-label-xs text-label-xs text-text-muted uppercase block mb-xs">Primary Trigger</span>
                  <span className="font-label-sm text-label-sm text-on-surface block">OOMKilled</span>
                </div>
                <div>
                  <span className="font-label-xs text-label-xs text-text-muted uppercase block mb-xs">Impact Radius</span>
                  <span className="font-label-sm text-label-sm text-signal-warning block">4 Microservices</span>
                </div>
                <div>
                  <span className="font-label-xs text-label-xs text-text-muted uppercase block mb-xs">Est. Resolution Time</span>
                  <span className="font-label-sm text-label-sm text-on-surface block">~2m 30s (Automated)</span>
                </div>
              </div>
            </div>

            {/* Agent Debate Panel */}
            <div className="bg-void-surface rounded-lg p-lg border border-outline-variant">
              <h3 className="font-headline-xl text-headline-xl text-text-primary mb-md flex items-center gap-sm">
                <span className="material-symbols-outlined text-secondary">forum</span>
                Agent Consensus Debate
              </h3>
              <div className="grid grid-cols-2 gap-lg relative">
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-outline-variant -translate-x-1/2"></div>
                {/* Agent 1 - Log Sentinel */}
                <div className="pr-md">
                  <div className="flex items-center gap-sm mb-sm">
                    <div className="w-8 h-8 rounded bg-tertiary-container text-on-tertiary-container flex items-center justify-center font-label-sm font-bold">L</div>
                    <span className="font-label-sm text-label-sm text-tertiary font-bold">Log Sentinel</span>
                  </div>
                  <div className="bg-void-elevated p-sm rounded border border-outline-variant relative">
                    <div className="absolute right-[-8px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[6px] border-t-transparent border-l-[8px] border-l-outline-variant border-b-[6px] border-b-transparent"></div>
                    <div className="absolute right-[-7px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[6px] border-t-transparent border-l-[8px] border-l-void-elevated border-b-[6px] border-b-transparent"></div>
                    <p className="font-body-base text-body-base text-on-surface-variant text-sm">
                      "Correlated error bursts in <code className="text-text-code">ledger-svc</code> logs starting at T-15m exactly match GC pauses in the payment pod. It's definitive."
                    </p>
                  </div>
                </div>
                {/* Agent 2 - Net Topology */}
                <div className="pl-md">
                  <div className="flex items-center gap-sm mb-sm justify-end">
                    <span className="font-label-sm text-label-sm text-primary font-bold">Net Topology</span>
                    <div className="w-8 h-8 rounded bg-primary-container text-on-primary-container flex items-center justify-center font-label-sm font-bold">N</div>
                  </div>
                  <div className="bg-void-elevated p-sm rounded border border-outline-variant relative">
                    <div className="absolute left-[-8px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[6px] border-t-transparent border-r-[8px] border-r-outline-variant border-b-[6px] border-b-transparent"></div>
                    <div className="absolute left-[-7px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[6px] border-t-transparent border-r-[8px] border-r-void-elevated border-b-[6px] border-b-transparent"></div>
                    <p className="font-body-base text-body-base text-on-surface-variant text-sm">
                      "Agreed. Ingress traffic volume hasn't spiked, ruling out a DDoS. Latency graphs map perfectly to the OOM trajectory."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (Span 4) */}
          <div className="lg:col-span-4 flex flex-col gap-lg">
            {/* Primary Action Area */}
            <div className="bg-void-surface rounded-lg p-lg border border-signal-neutral shadow-sm">
              <h3 className="font-label-sm text-label-sm text-text-muted uppercase tracking-widest mb-md border-b border-outline-variant pb-xs">Immediate Mitigation</h3>
              <button className="w-full bg-error-container hover:bg-error text-on-error-container font-headline-xl text-body-lg font-bold py-md px-lg rounded flex items-center justify-between transition-colors shadow-[0_0_10px_rgba(255,59,59,0.2)] mb-sm">
                <div className="flex items-center gap-sm">
                  <span className="material-symbols-outlined">gavel</span>
                  Isolate Target Pod
                </div>
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
              <button className="w-full bg-void-raised hover:bg-outline-variant text-text-primary border border-outline-variant font-label-sm py-sm px-md rounded flex items-center justify-center gap-sm transition-colors">
                <span className="material-symbols-outlined text-[18px]">history</span>
                Rollback Deployment
              </button>
            </div>

            {/* Anomaly Timeline */}
            <div className="bg-void-surface rounded-lg p-lg border border-outline-variant flex-1">
              <h3 className="font-headline-xl text-headline-xl text-text-primary mb-md">Event Propagation</h3>
              <div className="relative pl-sm">
                <div className="absolute left-[11px] top-2 bottom-2 w-px bg-outline-variant opacity-50"></div>

                {/* Timeline Item 1 - Critical */}
                <div className="relative pl-lg mb-md">
                  <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-void-base border-2 border-signal-critical flex items-center justify-center z-10 shadow-[0_0_8px_rgba(255,59,59,0.6)]">
                    <div className="w-2 h-2 bg-signal-critical rounded-full"></div>
                  </div>
                  <div className="flex justify-between items-baseline mb-xs">
                    <span className="font-label-sm text-label-sm text-signal-critical font-bold">OOMKilled</span>
                    <span className="font-label-xs text-label-xs text-text-muted">Now</span>
                  </div>
                  <p className="font-label-xs text-label-xs text-on-surface-variant font-mono"><span className="text-text-code">payment-svc</span> pod restarted by kubelet.</p>
                </div>

                {/* Timeline Item 2 - Warning */}
                <div className="relative pl-lg mb-md">
                  <div className="absolute left-[5px] top-2 w-3 h-3 rounded-full bg-void-base border border-signal-warning flex items-center justify-center z-10">
                    <div className="w-1.5 h-1.5 bg-signal-warning rounded-full"></div>
                  </div>
                  <div className="flex justify-between items-baseline mb-xs">
                    <span className="font-label-sm text-label-sm text-signal-warning">Latency Spike &gt; 2000ms</span>
                    <span className="font-label-xs text-label-xs text-text-muted">-2m 14s</span>
                  </div>
                  <p className="font-label-xs text-label-xs text-on-surface-variant font-mono"><span className="text-text-code">auth-gateway</span> timing out.</p>
                </div>

                {/* Timeline Item 3 - Info */}
                <div className="relative pl-lg mb-md">
                  <div className="absolute left-[5px] top-2 w-3 h-3 rounded-full bg-void-base border border-signal-info flex items-center justify-center z-10">
                    <div className="w-1.5 h-1.5 bg-signal-info rounded-full opacity-50"></div>
                  </div>
                  <div className="flex justify-between items-baseline mb-xs">
                    <span className="font-label-sm text-label-sm text-on-surface">Memory &gt; 90% Limit</span>
                    <span className="font-label-xs text-label-xs text-text-muted">-8m 40s</span>
                  </div>
                  <p className="font-label-xs text-label-xs text-text-muted font-mono">Prometheus alert threshold crossed.</p>
                </div>

                {/* Timeline Item 4 - Neutral */}
                <div className="relative pl-lg">
                  <div className="absolute left-[5px] top-2 w-3 h-3 rounded-full bg-void-base border border-outline-variant flex items-center justify-center z-10">
                    <div className="w-1.5 h-1.5 bg-outline-variant rounded-full opacity-30"></div>
                  </div>
                  <div className="flex justify-between items-baseline mb-xs">
                    <span className="font-label-sm text-label-sm text-text-muted">Deployment v1.4.2</span>
                    <span className="font-label-xs text-label-xs text-text-muted">-45m 00s</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
