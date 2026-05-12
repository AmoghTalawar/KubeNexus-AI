import { useState, useEffect } from 'react';

export function useMetricsStream(initialData) {
  const [metrics, setMetrics] = useState(initialData);

  useEffect(() => {
    const updateMetrics = () => {
      setMetrics(prev => ({
        ...prev,
        cpu: prev.cpu != null ? Math.min(100, Math.max(0, prev.cpu + (Math.random() * 10 - 5))) : undefined,
        memory: prev.memory != null ? Math.min(100, Math.max(0, prev.memory + (Math.random() * 8 - 4))) : undefined,
        health: prev.health != null ? Math.min(100, Math.max(0, prev.health + (Math.random() * 2 - 1))) : undefined,
        activeIncidents: prev.activeIncidents != null ? (Math.random() > 0.8 ? prev.activeIncidents + 1 : Math.max(0, prev.activeIncidents - (Math.random() > 0.9 ? 1 : 0))) : undefined
      }));
    };

    const interval = setInterval(updateMetrics, 3000);
    return () => clearInterval(interval);
  }, []);

  return metrics;
}

export function useChartDataStream(initialData) {
  const [data, setData] = useState(initialData);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
      
      setData(prev => {
        const last = prev[prev.length - 1] || {};
        const newDataPoint = { time: timeStr };
        
        // Randomly mutate all numeric keys
        for(const k of Object.keys(last)) {
          if (k !== 'time' && typeof last[k] === 'number') {
            newDataPoint[k] = Math.max(0, last[k] + (Math.random() * 0.1 - 0.05));
          }
        }
        
        const newArray = [...prev, newDataPoint];
        if (newArray.length > 20) newArray.shift(); // Keep last 20 elements
        return newArray;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return data;
}

export function usePodStream(initialData) {
  const [pods, setPods] = useState(initialData);

  useEffect(() => {
    const updatePods = () => {
      setPods(prev => prev.map(pod => {
        // Only randomly update some pods to simulate real behavior without too much noise
        if (Math.random() > 0.3) {
          const cpuVal = parseInt(pod.cpu);
          const memVal = parseInt(pod.mem);
          const newCpu = Math.min(100, Math.max(0, cpuVal + (Math.random() * 6 - 3)));
          const newMem = Math.min(100, Math.max(0, memVal + (Math.random() * 4 - 2)));
          
          let newScore = pod.score;
          // recalculate score based on severity (if cpu/mem is high, score goes up)
          if (newCpu > 90 || newMem > 90) newScore = Math.min(100, pod.score + Math.random() * 5);
          else if (newCpu < 50 && newMem < 50 && pod.score > 10) newScore = Math.max(0, pod.score - Math.random() * 2);

          let scoreColor = 'bg-signal-healthy';
          if (newScore > 80) scoreColor = 'bg-signal-critical';
          else if (newScore > 40) scoreColor = 'bg-signal-warning';
          else if (newScore < 20) scoreColor = 'bg-signal-info';

          return {
            ...pod,
            cpu: `${Math.round(newCpu)}%`,
            mem: `${Math.round(newMem)}%`,
            score: Math.round(newScore),
            scoreWidth: `${Math.round(newScore)}%`,
            scoreColor
          };
        }
        return pod;
      }));
    };

    const interval = setInterval(updatePods, 2500);
    return () => clearInterval(interval);
  }, []);

  return pods;
}

export function useLogStream(initialLogs) {
  const [logs, setLogs] = useState(initialLogs);

  useEffect(() => {
    const errorMessages = [
      'payment-service: Connection refused to redis',
      'auth-service: JWK fetch failed, timeout',
      'ingress-controller: 502 Bad Gateway upstream',
      'db-connector: duplicate key value violates unique constraint',
    ];
    const infoMessages = [
      'api-server: Request received for /api/v1/pods',
      'metrics-server: Scraped 1450 targets in 1.2s',
      'scheduler: Assigned payment-service to node-worker-02',
      'kubelet: Pulling image "nginx:latest"',
    ];
    const warnMessages = [
      'kubelet: Container memory usage approaching limit (85%)',
      'payment-service: Retrying connection to redis...',
      'auto-scaler: CPU utilization above target, waiting for stabilization',
    ];

    const interval = setInterval(() => {
      if (Math.random() > 0.6) {
        setLogs(prev => {
          const rand = Math.random();
          let level = 'INFO';
          let levelColor = 'text-signal-info';
          let msgList = infoMessages;
          let critical = false;
          let bg = '';
          
          if (rand > 0.9) {
            level = 'ERROR';
            levelColor = 'text-signal-critical';
            msgList = errorMessages;
            critical = true;
            bg = 'bg-signal-critical/10';
          } else if (rand > 0.7) {
            level = 'WARN';
            levelColor = 'text-signal-warning';
            msgList = warnMessages;
            bg = 'bg-signal-warning/5';
          }

          const msg = msgList[Math.floor(Math.random() * msgList.length)];
          const now = new Date();
          const time = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}:${String(now.getSeconds()).padStart(2,'0')}`;
          
          const newLog = {
            time, level, levelColor, msg, bg, critical
          };

          const newLogs = [...prev, newLog];
          if (newLogs.length > 50) newLogs.shift();
          return newLogs;
        });
      }
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return logs;
}

export function useAskAiSimulation() {
  const [messages, setMessages] = useState([
    { role: 'user', text: 'Why is auth-service slow?' },
    { role: 'ai', analysisComplete: true, pods: [{name: 'auth-service', status: 'high-cpu'}, {name: 'postgres-auth', status: 'contention'}], text: 'I\'ve analyzed the recent metrics. The latency degradation strongly correlates with a spike in database connection timeouts.'}
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const simulateAiResponse = (userInput) => {
    setMessages(prev => [...prev, { role: 'user', text: userInput }]);
    setIsTyping(true);

    setTimeout(() => {
      let responseText = "Based on cluster telemetry, there are no immediate anomalies.";
      let hasTable = false;
      let tableData = [];

      if (userInput.toLowerCase().includes('cpu') || userInput.toLowerCase().includes('top')) {
        responseText = "Here are the top CPU consumers right now:";
        hasTable = true;
        tableData = [
          { name: 'data-processor-worker-a1', cpu: '1.84', pct: '92%', color: 'text-signal-warning' },
          { name: 'data-processor-worker-b2', cpu: '1.75', pct: '88%', color: 'text-signal-warning', alt: true },
          { name: 'api-gateway-77d...', cpu: '0.45', pct: '22%', color: 'text-signal-healthy' },
        ];
      } else if (userInput.toLowerCase().includes('error')) {
        responseText = "There are recent ERRORs in payment-service related to Redis connection failures.";
      }

      setMessages(prev => [...prev, { 
        role: 'ai', 
        text: responseText, 
        hasTable, 
        tableData 
      }]);
      setIsTyping(false);
    }, 1500);
  };

  return { messages, isTyping, simulateAiResponse };
}

