import React from 'react';
import { Link } from 'react-router-dom';
import { useCandidates } from '../context/CandidateContext';
import CandidateCard from '../components/CandidateCard';
import SearchFilter from '../components/SearchFilter';
import StatsBar from '../components/StatsBar';
import Pagination from '../components/Pagination';

export default function Dashboard() {
  const { paginated, filtered, search, statusFilter } = useCandidates();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 page-enter">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-gray-900 dark:text-white">Candidates</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            {filtered.length} applicant{filtered.length !== 1 ? 's' : ''}
            {(search || statusFilter !== 'All') && ' matching your filters'}
          </p>
        </div>
        <Link to="/add" className="btn-primary self-start sm:self-auto flex items-center gap-2">
          <span className="text-lg leading-none">+</span>
          Add Candidate
        </Link>
      </div>

      {/* Stats */}
      <StatsBar />

      {/* Search & Filter */}
      <SearchFilter />

      {/* Grid */}
      {paginated.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {paginated.map((candidate, i) => (
            <CandidateCard key={candidate.id} candidate={candidate} index={i} />
          ))}
        </div>
      ) : (
        <div className="card p-16 text-center">
          <div className="text-5xl mb-4">🔍</div>
          <h3 className="font-display font-semibold text-gray-900 dark:text-white text-xl mb-2">No candidates found</h3>
          <p className="text-gray-500 dark:text-gray-400">Try adjusting your search or filter criteria</p>
        </div>
      )}

      {/* Pagination */}
      <Pagination />
    </div>
  );
}
