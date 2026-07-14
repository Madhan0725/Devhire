import React, { createContext, useState, useEffect, useContext } from 'react';
import { initialJobs } from '../data/mockData';
import { AuthContext } from './AuthContext';
import { authService } from '../services/firebase';

export const JobContext = createContext();

export const JobProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [jobs, setJobs] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');

  // Load jobs on mount or user changes
  useEffect(() => {
    const loadJobs = async () => {
      if (user && authService.isRealFirebase) {
        const firestoreJobs = await authService.getUserJobs(user.uid);
        if (firestoreJobs) {
          setJobs(firestoreJobs);
          return;
        }
      }
      
      const savedJobs = localStorage.getItem('devhire_jobs');
      setJobs(savedJobs ? JSON.parse(savedJobs) : initialJobs);
    };
    loadJobs();
  }, [user]);

  // Sync jobs on change
  useEffect(() => {
    if (jobs && jobs.length > 0) {
      localStorage.setItem('devhire_jobs', JSON.stringify(jobs));
      if (user && authService.isRealFirebase) {
        authService.saveUserJobs(user.uid, jobs);
      }
    }
  }, [jobs, user]);

  // CRUD Operations
  const addJob = (job) => {
    const newJob = {
      id: 'job-' + Date.now(),
      appliedDate: new Date().toISOString().split('T')[0],
      ...job
    };
    setJobs(prev => [newJob, ...prev]);
  };

  const editJob = (updatedJob) => {
    setJobs(prev => prev.map(job => job.id === updatedJob.id ? updatedJob : job));
  };

  const deleteJob = (id) => {
    setJobs(prev => prev.filter(job => job.id !== id));
  };

  // Searching & Filtering logic
  const filteredJobs = jobs.filter(job => {
    const matchesSearch = 
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'All' || job.status === statusFilter;
    
    let matchesLocation = true;
    if (locationFilter !== 'All') {
      if (locationFilter === 'Remote') {
        matchesLocation = job.location.toLowerCase().includes('remote');
      } else if (locationFilter === 'On-site') {
        matchesLocation = !job.location.toLowerCase().includes('remote') && !job.location.toLowerCase().includes('hybrid');
      } else if (locationFilter === 'Hybrid') {
        matchesLocation = job.location.toLowerCase().includes('hybrid');
      }
    }

    return matchesSearch && matchesStatus && matchesLocation;
  });

  return (
    <JobContext.Provider value={{
      jobs,
      filteredJobs,
      searchQuery,
      setSearchQuery,
      statusFilter,
      setStatusFilter,
      locationFilter,
      setLocationFilter,
      addJob,
      editJob,
      deleteJob
    }}>
      {children}
    </JobContext.Provider>
  );
};
