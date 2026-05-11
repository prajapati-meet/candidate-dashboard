import React from 'react';
import { useNavigate } from 'react-router-dom';
import StatusBadge from './StatusBadge';

const avatarColors = [
  'from-violet-500 to-purple-600',
  'from-blue-500 to-cyan-600',
  'from-green-500 to-emerald-600',
  'from-orange-500 to-amber-600',
  'from-pink-500 to-rose-600',
  'from-indigo-500 to-blue-600',
];

function getColor(name) {
  const idx = name.charCodeAt(0) % avatarColors.length;
  return avatarColors[idx];
}

function getInitials(name) {
  return name.split(' ').map(p => p[0]).join('').slice(0, 2).toUpperCase();
}

export default function CandidateCard({ candidate, index = 0 }) {
  const navigate = useNavigate();

  return (
    <div
      className="card hover:shadow-card-hover hover:-translate-y-1 cursor-pointer group animate-fade-in"
      style={{ animationDelay: `${index * 60}ms`, animationFillMode: 'both' }}
      onClick={() => navigate(`/candidate/${candidate.id}`)}
    >
      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${getColor(candidate.name)} flex items-center justify-center text-white font-display font-bold text-sm shadow-sm flex-shrink-0`}>
              {getInitials(candidate.name)}
            </div>
            <div>
              <h3 className="font-display font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors leading-tight">
                {candidate.name}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{candidate.college}</p>
            </div>
          </div>
          <StatusBadge status={candidate.status} />
        </div>

        {/* Email */}
        <a
          href={`mailto:${candidate.email}`}
          className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors block truncate mb-4"
          onClick={e => e.stopPropagation()}
        >
          {candidate.email}
        </a>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {candidate.skills.slice(0, 3).map(skill => (
            <span key={skill} className="text-xs px-2.5 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-lg font-mono">
              {skill}
            </span>
          ))}
          {candidate.skills.length > 3 && (
            <span className="text-xs px-2.5 py-1 bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400 rounded-lg font-mono">
              +{candidate.skills.length - 3}
            </span>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-800">
          <span className="text-xs text-gray-400 dark:text-gray-500 font-mono">
            Applied {new Date(candidate.appliedDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
          </span>
          <span className="text-xs text-primary-600 dark:text-primary-400 font-medium group-hover:underline">
            View details →
          </span>
        </div>
      </div>
    </div>
  );
}
