// /components/backup/ResilienceScoreCard.js
'use client';

export default function ResilienceScoreCard() {
  const metrics = [
    ['✅ Last Backup', 'Today, 03:14 AM'],
    ['📅 Backup Frequency', 'Every 6 Hours'],
    ['🧠 Recovery Point Objective', '≤ 15 mins'],
    ['⚡ Recovery Time Objective', '≤ 1 hour'],
    ['🧪 Last Recovery Test', 'Passed (4 days ago)'],
  ];

  return (
    <section className="py-20 px-6 md:px-10 bg-gradient-to-br from-black/5 to-white/30 dark:from-purple-950/40 dark:to-black">
      <div className="max-w-4xl mx-auto rounded-3xl border border-purple-300/30 dark:border-purple-600/20 p-8 backdrop-blur-lg bg-white/30 dark:bg-white/5">
        <h3 className="text-2xl md:text-3xl font-semibold text-center mb-10 bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-teal-400 dark:from-green-300 dark:to-teal-300">
          Resilience Score Card
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-gray-800 dark:text-gray-200">
          {metrics.map(([title, value], i) => (
            <div
              key={i}
              className="bg-white/60 dark:bg-white/10 p-5 rounded-xl border border-white/10 shadow-inner"
            >
              <p className="font-semibold mb-1">{title}</p>
              <p>{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
