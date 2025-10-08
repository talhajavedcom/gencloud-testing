'use client';
import { useState } from 'react';

const ResourceOptimizerPanel = () => (
  <section className="pt-24 pb-16 px-6 md:px-10 bg-gradient-to-br from-purple-100/30 to-white/30 dark:from-purple-950/30 dark:to-black">
    <div className="max-w-5xl mx-auto rounded-3xl border border-purple-300/30 dark:border-purple-600/20 p-8 backdrop-blur-lg bg-white/30 dark:bg-white/5">
      <h3 className="text-2xl md:text-3xl font-semibold text-center mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-pink-400 dark:from-purple-300 dark:to-pink-300">
        AWS Resource Optimization Panel
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center text-sm text-gray-700 dark:text-gray-300">
        {[
          ['28%', 'Idle Resource Waste Reduced'],
          ['$1,280', 'Monthly Savings Estimated'],
          ['9 hrs', 'Saved on Manual Scaling'],
        ].map(([val, label], i) => (
          <div
            key={i}
            className="bg-white/60 dark:bg-white/10 p-4 rounded-xl border dark:border-white/10 shadow-inner"
          >
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-300">
              {val}
            </div>
            <p>{label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ResourceOptimizerPanel;
