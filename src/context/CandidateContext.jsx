import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { mockCandidates } from '../data/candidates';

const CandidateContext = createContext();

const ACTIONS = {
  SET_CANDIDATES: 'SET_CANDIDATES',
  ADD_CANDIDATE: 'ADD_CANDIDATE',
  SET_SEARCH: 'SET_SEARCH',
  SET_STATUS_FILTER: 'SET_STATUS_FILTER',
  SET_PAGE: 'SET_PAGE',
  TOGGLE_DARK_MODE: 'TOGGLE_DARK_MODE',
  SET_API_USERS: 'SET_API_USERS',
};

const initialState = {
  candidates: [],
  search: '',
  statusFilter: 'All',
  page: 1,
  pageSize: 6,
  darkMode: localStorage.getItem('darkMode') === 'true',
  apiUsers: [],
};

function reducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_CANDIDATES:
      return { ...state, candidates: action.payload };
    case ACTIONS.ADD_CANDIDATE:
      return { ...state, candidates: [action.payload, ...state.candidates] };
    case ACTIONS.SET_SEARCH:
      return { ...state, search: action.payload, page: 1 };
    case ACTIONS.SET_STATUS_FILTER:
      return { ...state, statusFilter: action.payload, page: 1 };
    case ACTIONS.SET_PAGE:
      return { ...state, page: action.payload };
    case ACTIONS.TOGGLE_DARK_MODE:
      const newMode = !state.darkMode;
      localStorage.setItem('darkMode', newMode);
      return { ...state, darkMode: newMode };
    case ACTIONS.SET_API_USERS:
      return { ...state, apiUsers: action.payload };
    default:
      return state;
  }
}

export function CandidateProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    // Load from localStorage or use mock data
    const stored = localStorage.getItem('candidates');
    if (stored) {
      dispatch({ type: ACTIONS.SET_CANDIDATES, payload: JSON.parse(stored) });
    } else {
      dispatch({ type: ACTIONS.SET_CANDIDATES, payload: mockCandidates });
    }
  }, []);

  useEffect(() => {
    // Persist candidates to localStorage
    if (state.candidates.length > 0) {
      localStorage.setItem('candidates', JSON.stringify(state.candidates));
    }
  }, [state.candidates]);

  useEffect(() => {
    // Apply dark mode to document
    if (state.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.darkMode]);

  // Derived: filtered + paginated candidates
  const filtered = state.candidates.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(state.search.toLowerCase()) ||
                        c.email.toLowerCase().includes(state.search.toLowerCase()) ||
                        c.college.toLowerCase().includes(state.search.toLowerCase());
    const matchStatus = state.statusFilter === 'All' || c.status === state.statusFilter;
    return matchSearch && matchStatus;
  });

  const totalPages = Math.ceil(filtered.length / state.pageSize);
  const paginated = filtered.slice(
    (state.page - 1) * state.pageSize,
    state.page * state.pageSize
  );

  const addCandidate = (candidate) => {
    const newCandidate = {
      ...candidate,
      id: Date.now().toString(),
      appliedDate: new Date().toISOString().split('T')[0],
    };
    dispatch({ type: ACTIONS.ADD_CANDIDATE, payload: newCandidate });
  };

  return (
    <CandidateContext.Provider value={{
      ...state,
      filtered,
      paginated,
      totalPages,
      addCandidate,
      setSearch: (v) => dispatch({ type: ACTIONS.SET_SEARCH, payload: v }),
      setStatusFilter: (v) => dispatch({ type: ACTIONS.SET_STATUS_FILTER, payload: v }),
      setPage: (v) => dispatch({ type: ACTIONS.SET_PAGE, payload: v }),
      toggleDarkMode: () => dispatch({ type: ACTIONS.TOGGLE_DARK_MODE }),
      setApiUsers: (v) => dispatch({ type: ACTIONS.SET_API_USERS, payload: v }),
    }}>
      {children}
    </CandidateContext.Provider>
  );
}

export const useCandidates = () => useContext(CandidateContext);
