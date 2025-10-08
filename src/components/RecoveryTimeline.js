// /components/backup/RecoveryTimeline.js
'use client';

import { Clock, ShieldCheck, RefreshCcw, UploadCloud } from 'lucide-react';

const stages = [
  { icon: <UploadCloud />, label: 'Backup Initiated', color: 'from-blue-400 to-purple-400' },
  { icon: <ShieldCheck />, label: 'Encrypted & Stored', color: 'from-green-400 to-emerald-400' },
  { icon: <RefreshCcw />, label: 'Synced Across Regions', color: 'from-yellow-400 to-orange-400' },
  { icon: <Clock />, label: 'Ready for Recovery', color: 'from-pink-400 to-red-400' },
];

export default function RecoveryTimeline() {
  return (
    <section className="pt-20 pb-16 px-6 md:px-10 bg-gradient-to-br from-purple-100/30 to-white/30 dark:from-purple-950/30 dark:to-black">
      <div className="max-w-5xl mx-auto rounded-3xl border border-purple-300/30 dark:border-purple-600/20 p-8 backdrop-blur-lg bg-white/30 dark:bg-white/5">
        <h3 className="text-2xl md:text-3xl font-semibold text-center mb-10 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-400 dark:from-purple-300 dark:to-blue-300">
          Recovery Timeline
        </h3>
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
          {stages.map((stage, idx) => (
            <div key={idx} className="text-center flex flex-col items-center">
              <div className={`p-4 rounded-full bg-gradient-to-br ${stage.color} text-white mb-3`}>
                {stage.icon}
              </div>
              <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
                {stage.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
