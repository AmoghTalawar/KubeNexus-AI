import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import CountUp from 'react-countup';
import { useMetricsStream } from '../hooks/useMetricsStream';

const CountUpComponent = CountUp?.default ?? CountUp;

export default function ClusterOverview() {
  const navigate = useNavigate();
  const [timeRangeOpen, setTimeRangeOpen] = useState(false);
  const [timeRange, setTimeRange] = useState('Last 24 Hours');
  const [filterOpen, setFilterOpen] = useState(false);
  const cardHover = { y: -2, scale: 1.01 };
  const softSpring = { type: 'spring', stiffness: 220, damping: 22 };

  const liveMetrics = useMetricsStream({ cpu: 45, memory: 60, health: 72, activeIncidents: 3 });

  return (
    <div className="w-full max-w-[1600px] mx-auto p-lg flex flex-col gap-lg">
      {/* Page Header */}
      <motion.div
        className="flex justify-between items-end mb-sm"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <div>
          <h1 className="font-headline-2xl text-headline-2xl text-primary mb-xs">Fleet Overview</h1>
          <p className="font-body-base text-body-base text-text-secondary">Real-time telemetry and state analysis for all global clusters.</p>
        </div>
        <div className="flex gap-sm relative">
          <button 
            onClick={() => setTimeRangeOpen(!timeRangeOpen)}
            className="px-md py-sm rounded bg-void-surface border border-outline-variant font-label-sm text-label-sm text-on-surface hover:border-secondary transition-colors flex items-center gap-xs focus:outline-none focus:ring-1 focus:ring-secondary"
          >
            <span className="material-symbols-outlined text-[18px]">calendar_today</span>
            {timeRange}
          </button>
          <AnimatePresence>
            {timeRangeOpen && (
              <motion.div
                className="absolute top-full right-0 mt-1 w-48 bg-void-surface border border-outline-variant rounded shadow-lg z-50 overflow-hidden"
                initial={{ opacity: 0, y: -6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.98 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              >
                {['Last 1 Hour', 'Last 6 Hours', 'Last 24 Hours', 'Last 7 Days'].map(range => (
                  <button
                    key={range}
                    onClick={() => { setTimeRange(range); setTimeRangeOpen(false); }}
                    className="w-full text-left px-md py-sm font-label-sm text-label-sm text-on-surface hover:bg-void-elevated transition-colors"
                  >
                    {range}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Stat Cards Row */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-md"
        initial="hidden"
        animate="show"
        variants={{
          hidden: { opacity: 0 },
          show: { opacity: 1, transition: { staggerChildren: 0.08 } }
        }}
      >
        {/* Card 1: Cluster Health */}
        <motion.div
          onClick={() => navigate('/settings')}
          className="bg-void-surface border border-[rgba(255,255,255,0.06)] rounded p-md flex flex-col justify-between relative overflow-hidden group hover:border-signal-warning cursor-pointer transition-colors shadow-sm"
          variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
          whileHover={cardHover}
          transition={softSpring}
          layout
        >
          <div className="flex justify-between items-start mb-md">
            <span className="font-label-sm text-label-sm text-text-secondary flex items-center gap-xs">
              <span className="material-symbols-outlined text-[16px]">monitor_heart</span>
              Cluster Health
            </span>
            <span className="material-symbols-outlined text-signal-warning text-[20px]">warning</span>
          </div>
          <div className="flex items-baseline gap-xs">
            <span className="font-display text-display text-signal-warning tracking-tight">
              <CountUpComponent end={Math.round(liveMetrics.health)} duration={0.8} preserveValue />
            </span>
            <span className="font-headline-xl text-headline-xl text-signal-warning">%</span>
          </div>
          <div className="mt-sm font-label-xs text-label-xs text-text-muted">Degraded in eu-west-2</div>
          <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-signal-warning opacity-5 rounded-full blur-2xl group-hover:opacity-10 transition-opacity"></div>
        </motion.div>

        {/* Card 2: CPU Usage */}
        <motion.div
          onClick={() => navigate('/metrics')}
          className="bg-void-surface border border-[rgba(255,255,255,0.06)] rounded p-md flex flex-col justify-between relative overflow-hidden group hover:border-secondary cursor-pointer transition-colors shadow-sm"
          variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
          whileHover={cardHover}
          transition={softSpring}
          layout
        >
          <div className="flex justify-between items-start mb-md">
            <span className="font-label-sm text-label-sm text-text-secondary flex items-center gap-xs">
              <span className="material-symbols-outlined text-[16px]">memory</span>
              Aggregate CPU
            </span>
          </div>
          <div className="flex items-baseline gap-xs">
            <span className="font-display text-display text-primary tracking-tight">
              <CountUpComponent end={Math.round(liveMetrics.cpu)} duration={0.8} preserveValue />
            </span>
            <span className="font-headline-xl text-headline-xl text-primary">%</span>
          </div>
          <div className="mt-sm w-full h-1 bg-void-elevated rounded overflow-hidden">
            <motion.div
              className="h-full bg-secondary"
              initial={{ width: 0 }}
              animate={{ width: `${liveMetrics.cpu}%` }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
            ></motion.div>
          </div>
        </motion.div>

        {/* Card 3: Memory Usage */}
        <motion.div
          onClick={() => navigate('/metrics')}
          className="bg-void-surface border border-[rgba(255,255,255,0.06)] rounded p-md flex flex-col justify-between relative overflow-hidden group hover:border-secondary cursor-pointer transition-colors shadow-sm"
          variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
          whileHover={cardHover}
          transition={softSpring}
          layout
        >
          <div className="flex justify-between items-start mb-md">
            <span className="font-label-sm text-label-sm text-text-secondary flex items-center gap-xs">
              <span className="material-symbols-outlined text-[16px]">sd_storage</span>
              Aggregate Memory
            </span>
          </div>
          <div className="flex items-baseline gap-xs">
            <span className="font-display text-display text-primary tracking-tight">
              <CountUpComponent end={Math.round(liveMetrics.memory)} duration={0.8} preserveValue />
            </span>
            <span className="font-headline-xl text-headline-xl text-primary">%</span>
          </div>
          <div className="mt-sm w-full h-1 bg-void-elevated rounded overflow-hidden">
            <motion.div
              className="h-full bg-secondary"
              initial={{ width: 0 }}
              animate={{ width: `${liveMetrics.memory}%` }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
            ></motion.div>
          </div>
        </motion.div>

        {/* Card 4: Active Incidents */}
        <motion.div
          onClick={() => navigate('/alerts')}
          className="bg-void-surface border border-[rgba(255,255,255,0.06)] border-b-[3px] border-b-signal-critical rounded p-md flex flex-col justify-between relative overflow-hidden cursor-pointer group hover:bg-[rgba(255,59,59,0.02)] transition-colors shadow-[0_4px_24px_rgba(255,59,59,0.15)]"
          variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
          whileHover={cardHover}
          transition={softSpring}
          layout
        >
          <div className="flex justify-between items-start mb-md">
            <span className="font-label-sm text-label-sm text-signal-critical flex items-center gap-xs font-bold">
              <span className="material-symbols-outlined text-[16px]">error</span>
              Active Incidents
            </span>
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-signal-critical opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-signal-critical"></span>
            </span>
          </div>
          <div className="flex items-baseline gap-xs">
            <span className="font-display text-display text-signal-critical tracking-tight">
              <CountUpComponent end={Math.round(liveMetrics.activeIncidents)} duration={0.8} preserveValue />
            </span>
          </div>
          <div className="mt-sm font-label-xs text-label-xs text-signal-critical opacity-80 uppercase tracking-widest">Sev-1 Requires Action</div>
          <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-signal-critical opacity-20 rounded-full blur-xl group-hover:opacity-30 transition-opacity"></div>
        </motion.div>
      </motion.div>

      {/* Global Fleet Topology */}
      <motion.div
        className="mt-md flex flex-col gap-md"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.05, ease: 'easeOut' }}
      >
        <h2 className="font-headline-xl text-headline-xl text-primary flex items-center gap-sm">
          <span className="material-symbols-outlined text-secondary">public</span>
          Global Fleet Topology
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-md">
          {/* Map Area */}
          <motion.div
            className="lg:col-span-2 bg-void-surface border border-[rgba(255,255,255,0.06)] rounded p-md flex flex-col relative overflow-hidden min-h-[480px]"
            whileHover={{ boxShadow: '0 10px 30px rgba(0,0,0,0.18)' }}
            transition={softSpring}
            layout
          >
            <div className="flex justify-between items-center mb-md relative z-10">
              <div className="flex gap-sm">
                <span className="px-xs py-[2px] rounded-full border border-secondary text-secondary font-label-xs text-label-xs flex items-center gap-xs bg-void-base">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> Healthy (12)
                </span>
                <span className="px-xs py-[2px] rounded-full border border-signal-warning text-signal-warning font-label-xs text-label-xs flex items-center gap-xs bg-void-base">
                  <span className="w-1.5 h-1.5 rounded-full bg-signal-warning"></span> Warning (1)
                </span>
                <span className="px-xs py-[2px] rounded-full border border-signal-critical text-signal-critical font-label-xs text-label-xs flex items-center gap-xs bg-void-base">
                  <span className="w-1.5 h-1.5 rounded-full bg-signal-critical"></span> Critical (1)
                </span>
              </div>
              <div className="relative">
                <button onClick={() => setFilterOpen(!filterOpen)} className={`text-text-muted hover:text-secondary transition-colors focus:outline-none ${filterOpen ? 'text-secondary' : ''}`}>
                  <span className="material-symbols-outlined">filter_list</span>
                </button>
                <AnimatePresence>
                  {filterOpen && (
                    <motion.div
                      className="absolute top-full right-0 mt-2 w-48 bg-void-surface border border-outline-variant rounded shadow-lg z-50 overflow-hidden"
                      initial={{ opacity: 0, y: -6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.98 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                    >
                      <div className="px-md py-sm border-b border-outline-variant text-label-xs text-text-muted font-label-sm">Filter Topology</div>
                      <label className="flex items-center gap-sm px-md py-sm hover:bg-void-elevated cursor-pointer">
                        <input type="checkbox" defaultChecked className="rounded border-outline-variant bg-void-abyss text-secondary focus:ring-secondary" />
                        <span className="font-label-sm text-on-surface">Show Healthy</span>
                      </label>
                      <label className="flex items-center gap-sm px-md py-sm hover:bg-void-elevated cursor-pointer">
                        <input type="checkbox" defaultChecked className="rounded border-outline-variant bg-void-abyss text-secondary focus:ring-secondary" />
                        <span className="font-label-sm text-on-surface">Show Warnings</span>
                      </label>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
            <div className="flex-1 w-full bg-void-elevated rounded border border-outline-variant relative overflow-hidden">
              <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#1b2024 1px, transparent 1px)', backgroundSize: '24px 24px', opacity: 0.5 }}></div>
              <motion.div
                onClick={() => navigate('/metrics')}
                className="absolute top-[30%] left-[25%] flex flex-col items-center gap-xs cursor-pointer group z-10"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15, ...softSpring }}
                whileHover={{ scale: 1.08 }}
                layout
              >
                <motion.div
                  className="w-4 h-4 rounded-full bg-secondary shadow-[0_0_12px_rgba(116,255,225,0.6)] border-2 border-void-base z-10"
                  animate={{ boxShadow: ['0 0 10px rgba(116,255,225,0.4)', '0 0 16px rgba(116,255,225,0.8)', '0 0 10px rgba(116,255,225,0.4)'] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                ></motion.div>
                <span className="font-label-xs text-label-xs text-secondary bg-void-base px-1 rounded transition-colors group-hover:bg-secondary group-hover:text-void-base">us-east-1</span>
              </motion.div>
              <motion.div
                onClick={() => navigate('/metrics')}
                className="absolute top-[35%] left-[15%] flex flex-col items-center gap-xs cursor-pointer group z-10"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.22, ...softSpring }}
                whileHover={{ scale: 1.08 }}
                layout
              >
                <div className="w-3 h-3 rounded-full bg-secondary border-2 border-void-base z-10 transition-transform duration-300 group-hover:scale-125"></div>
                <span className="font-label-xs text-label-xs text-text-muted bg-void-base px-1 rounded transition-colors group-hover:bg-text-muted group-hover:text-void-base">us-west-2</span>
              </motion.div>
              <motion.div
                onClick={() => navigate('/dependency-graph')}
                className="absolute top-[25%] left-[45%] flex flex-col items-center gap-xs cursor-pointer group z-10"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, ...softSpring }}
                whileHover={{ scale: 1.08 }}
                layout
              >
                <motion.div
                  className="w-5 h-5 rounded-full bg-signal-warning shadow-[0_0_16px_rgba(255,140,0,0.6)] border-2 border-void-base z-10 flex items-center justify-center"
                  animate={{ boxShadow: ['0 0 12px rgba(255,140,0,0.4)', '0 0 20px rgba(255,140,0,0.8)', '0 0 12px rgba(255,140,0,0.4)'] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <span className="w-1 h-1 bg-void-base rounded-full"></span>
                </motion.div>
                <span className="font-label-xs text-label-xs text-signal-warning bg-void-base px-1 rounded transition-colors group-hover:bg-signal-warning group-hover:text-void-base">eu-west-2</span>
              </motion.div>
              <motion.div
                onClick={() => navigate('/dependency-graph')}
                className="absolute top-[55%] left-[75%] flex flex-col items-center gap-xs cursor-pointer group z-10"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.38, ...softSpring }}
                whileHover={{ scale: 1.08 }}
                layout
              >
                <motion.div
                  className="w-6 h-6 rounded-full bg-signal-critical shadow-[0_0_24px_rgba(255,59,59,0.8)] border-2 border-void-base z-10 flex items-center justify-center relative"
                  animate={{ boxShadow: ['0 0 18px rgba(255,59,59,0.5)', '0 0 26px rgba(255,59,59,0.9)', '0 0 18px rgba(255,59,59,0.5)'] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-signal-critical opacity-40"></span>
                </motion.div>
                <span className="font-label-xs text-label-xs text-signal-critical bg-void-base px-1 rounded font-bold transition-colors group-hover:bg-signal-critical group-hover:text-void-base">ap-southeast-1</span>
              </motion.div>
              <motion.svg
                className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
                preserveAspectRatio="none"
                viewBox="0 0 100 100"
              >
                <motion.path
                  d="M25 30 Q 35 20 45 25"
                  fill="none"
                  stroke="#74ffe1"
                  strokeWidth="0.5"
                  strokeDasharray="2 3"
                  animate={{ strokeDashoffset: [0, -10] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                />
                <motion.path
                  d="M45 25 Q 60 40 75 55"
                  fill="none"
                  stroke="#FF3B3B"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                  animate={{ strokeDashoffset: [0, -14] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
                />
                <motion.path
                  d="M15 35 Q 20 40 25 30"
                  fill="none"
                  stroke="#74ffe1"
                  strokeWidth="0.5"
                  strokeDasharray="2 3"
                  animate={{ strokeDashoffset: [0, -9] }}
                  transition={{ duration: 4.2, repeat: Infinity, ease: 'linear' }}
                />
              </motion.svg>
            </div>
          </motion.div>

          {/* Incident Stream */}
          <motion.div
            className="bg-void-surface border border-[rgba(255,255,255,0.06)] rounded flex flex-col overflow-hidden"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1, ease: 'easeOut' }}
            layout
          >
            <div className="p-md border-b border-[rgba(255,255,255,0.06)] bg-void-elevated">
              <h3 className="font-headline-xl text-body-lg text-primary flex items-center gap-sm">
                <span className="material-symbols-outlined text-[20px]">radar</span>
                Incident Stream
              </h3>
            </div>
            <div className="flex-1 overflow-y-auto p-md flex flex-col gap-sm">
              <motion.div
                onClick={() => navigate('/alerts/incident/1')}
                className="border border-signal-critical bg-[rgba(255,59,59,0.05)] rounded p-sm relative group cursor-pointer hover:bg-[rgba(255,59,59,0.1)] transition-colors"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                whileHover={{ scale: 1.01 }}
                layout
              >
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-signal-critical rounded-l"></div>
                <div className="flex justify-between items-start mb-xs pl-xs">
                  <motion.span
                    className="font-label-xs text-label-xs text-signal-critical px-xs py-[2px] border border-signal-critical rounded bg-void-base"
                    initial={{ scale: 0.92 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                  >
                    SEV-1
                  </motion.span>
                  <span className="font-label-xs text-label-xs text-text-muted">Just now</span>
                </div>
                <p className="font-body-base text-label-sm text-primary pl-xs leading-snug mb-xs">OOMKilled pods spike in payment-gateway</p>
                <div className="font-label-xs text-label-xs text-text-secondary pl-xs flex items-center gap-xs">
                  <span className="material-symbols-outlined text-[14px]">location_on</span> ap-southeast-1
                </div>
              </motion.div>
              <motion.div
                onClick={() => navigate('/alerts/incident/2')}
                className="border border-outline-variant bg-void-base rounded p-sm relative group cursor-pointer hover:border-signal-warning transition-colors"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: 0.05, ease: 'easeOut' }}
                whileHover={{ scale: 1.01 }}
                layout
              >
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-signal-warning rounded-l opacity-50 group-hover:opacity-100 transition-opacity"></div>
                <div className="flex justify-between items-start mb-xs pl-xs">
                  <motion.span
                    className="font-label-xs text-label-xs text-signal-warning px-xs py-[2px] border border-signal-warning rounded bg-void-base"
                    initial={{ scale: 0.92 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                  >
                    WARN
                  </motion.span>
                  <span className="font-label-xs text-label-xs text-text-muted">12m ago</span>
                </div>
                <p className="font-body-base text-label-sm text-on-surface pl-xs leading-snug mb-xs">High latency on DB replica sync</p>
                <div className="font-label-xs text-label-xs text-text-secondary pl-xs flex items-center gap-xs">
                  <span className="material-symbols-outlined text-[14px]">location_on</span> eu-west-2
                </div>
              </motion.div>
              <motion.div
                onClick={() => navigate('/logs')}
                className="border border-outline-variant bg-void-base rounded p-sm relative group cursor-pointer hover:border-secondary transition-colors"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: 0.1, ease: 'easeOut' }}
                whileHover={{ scale: 1.01 }}
                layout
              >
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-secondary rounded-l opacity-30 group-hover:opacity-100 transition-opacity"></div>
                <div className="flex justify-between items-start mb-xs pl-xs">
                  <span className="font-label-xs text-label-xs text-text-muted px-xs py-[2px] border border-outline-variant rounded bg-void-base">INFO</span>
                  <span className="font-label-xs text-label-xs text-text-muted">1h ago</span>
                </div>
                <p className="font-body-base text-label-sm text-on-surface-variant pl-xs leading-snug mb-xs">Node pool autoscaling event completed</p>
                <div className="font-label-xs text-label-xs text-text-secondary pl-xs flex items-center gap-xs">
                  <span className="material-symbols-outlined text-[14px]">location_on</span> us-east-1
                </div>
              </motion.div>
            </div>
            <div className="p-xs border-t border-[rgba(255,255,255,0.06)] bg-void-base text-center">
              <button onClick={() => navigate('/alerts')} className="font-label-xs text-label-xs text-secondary hover:text-primary transition-colors py-xs w-full">
                VIEW ALL EVENTS
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
