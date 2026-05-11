import React from 'react';
import { useCandidates } from '../context/CandidateContext';
import { STATUSES } from '../data/candidates';

const statColors = {
  Applied:   'text-blue-600 dark:text-blue-400',
  Screening: 'text-yellow-600 dark:text-yellow-400',
  Interview: 'text-purple-600 dark:text-purple-400',
  Offered:   'text-green-600 dark:text-green-400',
  Rejected:  'text-red-500 dark:text-red-400',
};

export default function StatsBar() {
  const { candidates } = useCandidates();

  const counts = STATUSES.filter(s => s !== 'All').map(status => ({
    status,
    count: candidates.filter(c => c.status === status).length,
  }));

  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-8">
      {counts.map(({ status, count }) => (
        <div key={status} className="card p-4 hover:shadow-card-hover transition-all">
          <div className={`font-display text-2xl font-bold ${statColors[status]}`}>{count}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 font-medium">{status}</div>
        </div>
      ))}
    </div>
  );
}
