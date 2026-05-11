import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCandidates } from '../context/CandidateContext';
import StatusBadge from '../components/StatusBadge';

const avatarColors = [
  'from-violet-500 to-purple-600', 'from-blue-500 to-cyan-600',
  'from-green-500 to-emerald-600', 'from-orange-500 to-amber-600',
  'from-pink-500 to-rose-600', 'from-indigo-500 to-blue-600',
];
const getColor = name => avatarColors[name.charCodeAt(0) % avatarColors.length];
const getInitials = name => name.split(' ').map(p => p[0]).join('').slice(0, 2).toUpperCase();

function InfoRow({ label, value }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-1 py-3 border-b border-gray-100 dark:border-gray-800 last:border-0">
      <span className="text-xs font-mono text-gray-400 dark:text-gray-500 sm:w-40 flex-shrink-0 uppercase tracking-wider">{label}</span>
      <span className="text-sm text-gray-800 dark:text-gray-200 font-medium">{value || '—'}</span>
    </div>
  );
}

export default function CandidateDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { candidates } = useCandidates();

  const candidate = candidates.find(c => c.id === id);

  if (!candidate) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center page-enter">
        <div className="text-6xl mb-4">😕</div>
        <h2 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-2">Candidate Not Found</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">This candidate may have been removed.</p>
        <button onClick={() => navigate('/')} className="btn-primary">← Back to Dashboard</button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 page-enter">
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm font-medium mb-6 transition-colors group"
      >
        <span className="group-hover:-translate-x-1 transition-transform">←</span> Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Profile card */}
        <div className="lg:col-span-1 space-y-5">
          <div className="card p-6 text-center">
            <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${getColor(candidate.name)} flex items-center justify-center text-white font-display font-bold text-2xl shadow-lg mx-auto mb-4`}>
              {getInitials(candidate.name)}
            </div>
            <h1 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-1">{candidate.name}</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{candidate.college}</p>
            <StatusBadge status={candidate.status} size="lg" />

            {candidate.bio && (
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-4 text-left leading-relaxed">{candidate.bio}</p>
            )}
          </div>

          {/* Links */}
          <div className="card p-5 space-y-2">
            <h3 className="font-display font-semibold text-gray-900 dark:text-white text-sm mb-3">Links</h3>
            {[
              { label: 'GitHub', url: candidate.github, icon: '⌨️' },
              { label: 'LinkedIn', url: candidate.linkedin, icon: '💼' },
              { label: 'Portfolio', url: candidate.portfolio, icon: '🌐' },
            ].map(link => (
              link.url ? (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <span>{link.icon}</span>
                  <span className="font-medium">{link.label}</span>
                  <span className="ml-auto text-gray-400">→</span>
                </a>
              ) : (
                <div key={link.label} className="flex items-center gap-3 text-sm text-gray-400 dark:text-gray-600 p-2">
                  <span>{link.icon}</span>
                  <span>{link.label} — Not provided</span>
                </div>
              )
            ))}
          </div>
        </div>

        {/* Right: Details */}
        <div className="lg:col-span-2 space-y-5">
          <div className="card p-6">
            <h2 className="font-display font-semibold text-gray-900 dark:text-white mb-1">Contact & Application</h2>
            <p className="text-xs text-gray-400 dark:text-gray-500 mb-4 font-mono">Applied {new Date(candidate.appliedDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            <InfoRow label="Email" value={candidate.email} />
            <InfoRow label="Phone" value={candidate.phone} />
            <InfoRow label="Location" value={candidate.location} />
            <InfoRow label="Status" value={<StatusBadge status={candidate.status} />} />
          </div>

          <div className="card p-6">
            <h2 className="font-display font-semibold text-gray-900 dark:text-white mb-4">Education</h2>
            <InfoRow label="College" value={candidate.college} />
            <InfoRow label="Degree" value={candidate.degree} />
            <InfoRow label="Graduation" value={candidate.graduationYear} />
            <InfoRow label="GPA" value={candidate.gpa} />
            <InfoRow label="Experience" value={candidate.experience} />
          </div>

          <div className="card p-6">
            <h2 className="font-display font-semibold text-gray-900 dark:text-white mb-4">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {candidate.skills.map(skill => (
                <span key={skill} className="px-3 py-1.5 bg-primary-50 dark:bg-primary-950 text-primary-700 dark:text-primary-300 rounded-lg text-sm font-mono font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
