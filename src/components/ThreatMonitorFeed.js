'use client';
import { useEffect, useState } from 'react';
import { AlertTriangle, ShieldCheck, Radar } from 'lucide-react';

const mockThreats = [
  {
    id: 1,
    type: 'Malware Detection',
    level: 'High',
    status: 'Mitigated',
    icon: <AlertTriangle className="text-red-500 w-5 h-5" />,
  },
  {
    id: 2,
    type: 'Unauthorized Access',
    level: 'Medium',
    status: 'Blocked',
    icon: <ShieldCheck className="text-yellow-400 w-5 h-5" />,
  },
  {
    id: 3,
    type: 'Port Scan Attempt',
    level: 'Low',
    status: 'Monitored',
    icon: <Radar className="text-blue-400 w-5 h-5" />,
  },
];

export default function ThreatMonitorFeed() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setLogs((prev) => {
        const next = [mockThreats[i % mockThreats.length], ...prev];
        return next.slice(0, 5);
      });
      i++;
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 px-6 md:px-10 bg-black dark:bg-black text-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
         Real-Time Threat Monitor
        </h2>
        <div className="bg-white/5 border border-purple-300/10 rounded-xl p-6 backdrop-blur">
          <div className="space-y-4 max-h-80 overflow-y-auto scroll-smooth pr-2">
            {logs.map((log, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between border-b border-white/10 pb-3"
              >
                <div className="flex items-center gap-3">
                  {log.icon}
                  <div>
                    <p className="text-sm font-medium">{log.type}</p>
                    <p className="text-xs text-gray-400">
                      Level: {log.level}
                    </p>
                  </div>
                </div>
                <span className="text-xs text-right text-green-400">
                  {log.status}
                </span>
              </div>
            ))}
            {logs.length === 0 && (
              <p className="text-center text-gray-500 text-sm">No threats detected yet.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
