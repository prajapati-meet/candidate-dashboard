import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CandidateProvider } from './context/CandidateContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import CandidateDetail from './pages/CandidateDetail';
import AddCandidate from './pages/AddCandidate';
import ApiUsers from './pages/ApiUsers';

function App() {
  return (
    <CandidateProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-surface-light dark:bg-surface-dark transition-colors duration-300">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/candidate/:id" element={<CandidateDetail />} />
              <Route path="/add" element={<AddCandidate />} />
              <Route path="/api-users" element={<ApiUsers />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </CandidateProvider>
  );
}

export default App;
