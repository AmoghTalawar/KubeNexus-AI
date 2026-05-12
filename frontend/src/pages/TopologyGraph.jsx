import { motion } from 'framer-motion';

export default function TopologyGraph() {
  const softSpring = { type: 'spring', stiffness: 320, damping: 20 };
  const edgePulse = { duration: 3.6, repeat: Infinity, ease: 'linear' };

  return (
    <div className="flex-1 relative overflow-hidden bg-void-base h-[calc(100vh-56px)]">
      {/* Background Dot Grid */}
      <div className="absolute inset-0 dot-grid pointer-events-none"></div>
      <div className="absolute inset-0 pointer-events-none opacity-70" style={{ background: 'radial-gradient(80% 60% at 50% 40%, rgba(116,255,225,0.08) 0%, rgba(0,0,0,0) 60%)' }}></div>
      <div className="absolute inset-0 pointer-events-none opacity-60" style={{ background: 'radial-gradient(60% 50% at 65% 70%, rgba(255,59,59,0.08) 0%, rgba(0,0,0,0) 65%)' }}></div>

      {/* Top Right Controls */}
      <motion.div
        className="absolute top-lg right-lg z-20 flex flex-col gap-sm"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      >
        <motion.div className="bg-void-surface border border-outline-variant rounded flex flex-col shadow-sm" whileHover={{ scale: 1.02 }} transition={softSpring}>
          <button className="w-10 h-10 flex items-center justify-center text-text-secondary hover:text-secondary hover:bg-void-raised transition-colors border-b border-outline-variant">
            <span className="material-symbols-outlined">add</span>
          </button>
          <button className="w-10 h-10 flex items-center justify-center text-text-secondary hover:text-secondary hover:bg-void-raised transition-colors">
            <span className="material-symbols-outlined">remove</span>
          </button>
        </motion.div>
        <motion.button className="w-10 h-10 bg-void-surface border border-outline-variant rounded flex items-center justify-center text-text-secondary hover:text-secondary hover:bg-void-raised shadow-sm transition-colors" title="Reset View" whileHover={{ scale: 1.04 }} transition={softSpring}>
          <span className="material-symbols-outlined">center_focus_strong</span>
        </motion.button>
      </motion.div>

      {/* Graph Container */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Edges SVG Layer */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
          <defs>
            <filter id="glow-edge-critical" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur result="blur" stdDeviation="3" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <filter id="glow-edge-soft" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur result="blur" stdDeviation="5" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
          <motion.line stroke="#00B4FF" strokeDasharray="4 4" strokeOpacity="0.6" strokeWidth="1.5" x1="50%" x2="30%" y1="50%" y2="25%" animate={{ strokeDashoffset: [0, -18], opacity: [0.35, 0.75, 0.35] }} transition={{ ...edgePulse, delay: 0.1 }} />
          <motion.line filter="url(#glow-edge-soft)" stroke="#00B4FF" strokeOpacity="0.1" strokeWidth="4" x1="50%" x2="30%" y1="50%" y2="25%" animate={{ opacity: [0.06, 0.2, 0.06] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }} />
          <motion.line stroke="#00B4FF" strokeOpacity="0.8" strokeWidth="2.5" x1="50%" x2="70%" y1="50%" y2="30%" animate={{ strokeDashoffset: [0, -14], opacity: [0.45, 0.9, 0.45] }} strokeDasharray="6 6" transition={{ ...edgePulse, delay: 0.2 }} />
          <motion.line stroke="#00B4FF" strokeOpacity="0.4" strokeWidth="1" x1="50%" x2="75%" y1="50%" y2="70%" animate={{ strokeDashoffset: [0, -12], opacity: [0.2, 0.55, 0.2] }} strokeDasharray="5 6" transition={{ ...edgePulse, delay: 0.3 }} />
          <motion.line filter="url(#glow-edge-critical)" stroke="#FF3B3B" strokeOpacity="0.9" strokeWidth="2" x1="50%" x2="25%" y1="50%" y2="65%" animate={{ strokeDashoffset: [0, -22], opacity: [0.5, 1, 0.5] }} strokeDasharray="5 7" transition={{ duration: 2.9, repeat: Infinity, ease: 'linear' }} />
          <motion.line stroke="#00B4FF" strokeOpacity="0.2" strokeWidth="1" x1="30%" x2="70%" y1="25%" y2="30%" animate={{ strokeDashoffset: [0, -16], opacity: [0.1, 0.35, 0.1] }} strokeDasharray="4 6" transition={{ ...edgePulse, delay: 0.4 }} />
          <motion.line stroke="#00B4FF" strokeOpacity="0.2" strokeWidth="1" x1="70%" x2="75%" y1="30%" y2="70%" animate={{ strokeDashoffset: [0, -16], opacity: [0.1, 0.35, 0.1] }} strokeDasharray="4 6" transition={{ ...edgePulse, delay: 0.5 }} />
        </svg>

        {/* Nodes Layer */}
        <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 10 }}>
          {/* Central Critical Node */}
          <motion.div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer group"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            whileHover={{ scale: 1.04 }}
          >
            <motion.div className="absolute -inset-4 rounded-full border border-signal-critical opacity-30 shadow-[0_0_24px_rgba(255,59,59,0.5)]" animate={{ opacity: [0.25, 0.7, 0.25] }} transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}></motion.div>
            <motion.div className="absolute -inset-2 rounded-full border border-signal-critical opacity-50" animate={{ opacity: [0.35, 0.85, 0.35] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}></motion.div>
            <motion.div className="relative w-16 h-16 rounded-full bg-void-abyss border-2 border-signal-critical flex items-center justify-center shadow-[0_0_32px_rgba(255,59,59,0.6)] z-10" animate={{ boxShadow: ['0 0 22px rgba(255,59,59,0.45)', '0 0 38px rgba(255,59,59,0.85)', '0 0 22px rgba(255,59,59,0.45)'] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
              <span className="material-symbols-outlined text-signal-critical text-[32px]">warning</span>
            </motion.div>
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-sm whitespace-nowrap bg-void-surface border border-outline-variant px-sm py-xs rounded font-label-sm text-signal-critical flex items-center gap-xs shadow-md">
              <span className="w-2 h-2 rounded-full bg-signal-critical animate-pulse"></span>
              student-portal-7d9f8c
            </div>
          </motion.div>

          {/* Node 1: Payment Gateway (Warning / Top Left) */}
          <motion.div
            className="absolute top-[25%] left-[30%] transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, ...softSpring }}
            whileHover={{ scale: 1.1 }}
          >
            <motion.div className="relative w-12 h-12 rounded-full bg-void-surface border border-signal-warning flex items-center justify-center shadow-[0_0_16px_rgba(255,140,0,0.3)]" animate={{ boxShadow: ['0 0 10px rgba(255,140,0,0.2)', '0 0 20px rgba(255,140,0,0.6)', '0 0 10px rgba(255,140,0,0.2)'] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}>
              <span className="material-symbols-outlined text-signal-warning text-[24px]">payments</span>
            </motion.div>
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-sm whitespace-nowrap bg-void-base border border-outline-variant px-sm py-xs rounded font-label-xs text-text-primary">
              payment-gateway
            </div>
          </motion.div>

          {/* Node 2: Auth Service (Healthy / Top Right) */}
          <motion.div
            className="absolute top-[30%] left-[70%] transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.18, ...softSpring }}
            whileHover={{ scale: 1.1 }}
          >
            <motion.div className="relative w-12 h-12 rounded-full bg-void-surface border border-signal-healthy flex items-center justify-center shadow-[0_0_12px_rgba(0,229,196,0.2)]" animate={{ boxShadow: ['0 0 7px rgba(0,229,196,0.16)', '0 0 16px rgba(0,229,196,0.4)', '0 0 7px rgba(0,229,196,0.16)'] }} transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}>
              <span className="material-symbols-outlined text-signal-healthy text-[24px]">admin_panel_settings</span>
            </motion.div>
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-sm whitespace-nowrap bg-void-base border border-outline-variant px-sm py-xs rounded font-label-xs text-text-primary">
              auth-service
            </div>
          </motion.div>

          {/* Node 3: User DB (Healthy / Bottom Right) */}
          <motion.div
            className="absolute top-[70%] left-[75%] transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.26, ...softSpring }}
            whileHover={{ scale: 1.1 }}
          >
            <motion.div className="relative w-10 h-10 rounded-full bg-void-surface border border-signal-healthy flex items-center justify-center shadow-[0_0_8px_rgba(0,229,196,0.1)]" animate={{ boxShadow: ['0 0 5px rgba(0,229,196,0.12)', '0 0 12px rgba(0,229,196,0.3)', '0 0 5px rgba(0,229,196,0.12)'] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}>
              <span className="material-symbols-outlined text-signal-healthy text-[20px]">storage</span>
            </motion.div>
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-sm whitespace-nowrap bg-void-base border border-outline-variant px-sm py-xs rounded font-label-xs text-text-primary">
              user-db
            </div>
          </motion.div>

          {/* Node 4: Message Queue (Warning / Bottom Left) */}
          <motion.div
            className="absolute top-[65%] left-[25%] transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.32, ...softSpring }}
            whileHover={{ scale: 1.1 }}
          >
            <motion.div className="relative w-14 h-14 rounded-full bg-void-surface border-2 border-signal-warning flex items-center justify-center shadow-[0_0_20px_rgba(255,140,0,0.4)]" animate={{ boxShadow: ['0 0 12px rgba(255,140,0,0.25)', '0 0 24px rgba(255,140,0,0.6)', '0 0 12px rgba(255,140,0,0.25)'] }} transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}>
              <span className="material-symbols-outlined text-signal-warning text-[28px]">queue</span>
            </motion.div>
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-sm whitespace-nowrap bg-void-base border border-outline-variant px-sm py-xs rounded font-label-xs text-text-primary">
              message-queue
            </div>
            <div className="absolute -top-2 -right-6 bg-void-raised border border-signal-warning text-signal-warning font-label-xs px-1 rounded">
              450ms
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Overlay Detail Panel */}
      <motion.div
        className="absolute bottom-lg left-lg z-20 w-80 bg-void-surface border border-outline-variant rounded-lg p-md shadow-[0_12px_36px_rgba(0,0,0,0.5)]"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      >
        <div className="flex items-start justify-between mb-sm">
          <div className="flex items-center gap-sm">
            <span className="material-symbols-outlined text-signal-critical">error</span>
            <h3 className="font-headline-xl text-signal-critical">Critical Anomaly</h3>
          </div>
          <button className="text-text-muted hover:text-text-primary">
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>
        <div className="space-y-sm mb-md">
          <div className="font-label-sm text-text-primary">Node: <span className="font-hero text-text-secondary">student-portal-7d9f8c</span></div>
          <div className="font-label-sm text-text-primary">Root Cause AI Confidence: <span className="text-signal-critical font-bold">98%</span></div>
        </div>
        <div className="space-y-xs">
          <div className="flex justify-between font-label-xs text-text-muted">
            <span>CPU Saturation</span>
            <span className="text-signal-critical">99.9%</span>
          </div>
          <div className="w-full bg-void-base h-2 rounded overflow-hidden">
            <motion.div className="bg-signal-critical h-full" initial={{ width: 0 }} animate={{ width: '99%' }} transition={{ duration: 1, ease: 'easeOut' }}></motion.div>
          </div>
        </div>
        <div className="mt-md pt-sm border-t border-outline-variant flex gap-sm">
          <motion.button className="flex-1 bg-void-raised border border-outline-variant text-text-primary font-label-sm py-sm rounded hover:border-secondary hover:text-secondary transition-colors" whileHover={{ y: -1 }} transition={softSpring}>
            View Logs
          </motion.button>
          <motion.button className="flex-1 bg-signal-critical text-void-abyss font-bold font-label-sm py-sm rounded hover:opacity-80 transition-opacity" whileHover={{ y: -1 }} transition={softSpring}>
            Isolate Pod
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
