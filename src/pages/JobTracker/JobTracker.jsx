import React, { useContext, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { JobContext } from '../../context/JobContext';
import { NotificationContext } from '../../context/NotificationContext';
import { SettingsContext } from '../../context/SettingsContext';
import { indianStates } from '../../data/mockData';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import { Badge } from '../../components/UI/Badge';
import {
  Briefcase,
  MapPin,
  Calendar as CalendarIcon,
  Search,
  Plus,
  Edit2,
  Trash2,
  Columns,
  List,
  X,
  SlidersHorizontal,
  ChevronRight
} from 'lucide-react';

export const JobTracker = () => {
  const {
    filteredJobs,
    jobs,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    locationFilter,
    setLocationFilter,
    addJob,
    editJob,
    deleteJob
  } = useContext(JobContext);

  const { showToast } = useContext(NotificationContext);
  const { region, currency, formatCurrency } = useContext(SettingsContext);

  const [viewMode, setViewMode] = useState('kanban'); // 'kanban' or 'list'
  const [modalOpen, setModalOpen] = useState(false);
  const [activeJob, setActiveJob] = useState(null); // Null for new job, object for editing

  // Split location input state
  const [cityInput, setCityInput] = useState('');
  const [stateInput, setStateInput] = useState('Karnataka');

  // Form local state
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    package: '',
    location: '',
    status: 'Applied',
    notes: ''
  });

  const columns = ['Wishlist', 'Applied', 'Interview', 'Assessment', 'Offer', 'Rejected'];

  const openAddModal = () => {
    setActiveJob(null);
    setFormData({
      company: '',
      role: '',
      package: '',
      location: '',
      status: 'Applied',
      notes: ''
    });
    setCityInput('');
    setStateInput('Karnataka');
    setModalOpen(true);
  };

  const openEditModal = (job) => {
    setActiveJob(job);
    setFormData({
      company: job.company,
      role: job.role,
      package: job.package,
      location: job.location,
      status: job.status,
      notes: job.notes || ''
    });
    
    // Parse location e.g. "Bangalore, Karnataka"
    const parts = job.location ? job.location.split(',').map(p => p.trim()) : [];
    if (parts.length >= 2) {
      setCityInput(parts[0]);
      setStateInput(parts[1]);
    } else {
      setCityInput(job.location || '');
      setStateInput('');
    }
    setModalOpen(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.company || !formData.role) {
      showToast('Company and Role are required fields.', 'warning');
      return;
    }

    const finalLocation = cityInput && stateInput ? `${cityInput}, ${stateInput}` : (cityInput || stateInput || 'Unknown');
    const finalPackage = formatCurrency(formData.package);

    if (activeJob) {
      // Edit
      editJob({ ...activeJob, ...formData, location: finalLocation, package: finalPackage });
      showToast(`Updated application for ${formData.company}!`, 'success');
    } else {
      // Add
      addJob({ ...formData, location: finalLocation, package: finalPackage });
      showToast(`Added application for ${formData.company}!`, 'success');
    }
    setModalOpen(false);
  };

  const handleDelete = (id, company) => {
    if (window.confirm(`Are you sure you want to delete the ${company} application?`)) {
      deleteJob(id);
      showToast(`Deleted ${company} application.`, 'info');
      if (modalOpen) setModalOpen(false);
    }
  };

  const moveJobStatus = (job, newStatus) => {
    editJob({ ...job, status: newStatus });
    showToast(`Moved ${job.company} to ${newStatus}`, 'success');
  };

  return (
    <div className="space-y-6 text-left">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
            Job Tracker
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Organize your job search pipeline in Kanban columns or table list views.
          </p>
        </div>
        <Button
          onClick={openAddModal}
          variant="primary"
          iconLeft={<Plus className="w-4.5 h-4.5" />}
        >
          Add Application
        </Button>
      </div>

      {/* Filter Controls */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-2xl glass-panel">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
          {/* Search bar */}
          <div className="relative flex-grow sm:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search company, role, location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-850 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          {/* Location filter */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-slate-400" />
            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-650 dark:text-slate-350 focus:outline-none"
            >
              <option value="All">All Locations</option>
              <option value="Remote">Remote Only</option>
              <option value="Hybrid">Hybrid</option>
              <option value="On-site">On-site Only</option>
            </select>
          </div>

          {/* Status filter (List mode only) */}
          {viewMode === 'list' && (
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-650 dark:text-slate-350 focus:outline-none"
            >
              <option value="All">All Statuses</option>
              {columns.map(col => (
                <option key={col} value={col}>{col}</option>
              ))}
            </select>
          )}
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl self-end md:self-auto">
          <button
            onClick={() => setViewMode('kanban')}
            className={`p-1.5 rounded-lg transition-all ${
              viewMode === 'kanban' 
                ? 'bg-white dark:bg-slate-800 text-indigo-500 shadow-sm' 
                : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
            }`}
          >
            <Columns className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-1.5 rounded-lg transition-all ${
              viewMode === 'list' 
                ? 'bg-white dark:bg-slate-800 text-indigo-500 shadow-sm' 
                : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Board/Table Body */}
      {viewMode === 'kanban' ? (
        // Kanban Columns
        <div className="overflow-x-auto pb-4">
          <div className="flex gap-4 min-w-[1000px]">
            {columns.map((col) => {
              const colJobs = filteredJobs.filter(job => job.status === col);
              return (
                <div key={col} className="flex-1 min-w-[280px] bg-slate-100/40 dark:bg-slate-950/20 p-4 rounded-3xl border border-slate-200/50 dark:border-slate-900 space-y-4">
                  {/* Column Header */}
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm text-slate-800 dark:text-slate-200 font-display flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${
                        col === 'Offer' ? 'bg-emerald-500' :
                        col === 'Interview' ? 'bg-amber-500' :
                        col === 'Assessment' ? 'bg-purple-500' :
                        col === 'Applied' ? 'bg-blue-500' :
                        col === 'Rejected' ? 'bg-rose-500' : 'bg-slate-400'
                      }`} />
                      {col}
                    </span>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-200/60 dark:bg-slate-900 text-slate-500 dark:text-slate-400">
                      {colJobs.length}
                    </span>
                  </div>

                  {/* Cards container */}
                  <div className="space-y-3 min-h-[400px]">
                    {colJobs.map((job) => (
                      <motion.div
                        key={job.id}
                        layout
                        onClick={() => openEditModal(job)}
                        className="group relative bg-white dark:bg-slate-900/60 p-4.5 rounded-2xl border border-slate-200 dark:border-slate-850 hover:border-indigo-500 dark:hover:border-indigo-500/50 shadow-sm hover:shadow-md cursor-pointer transition-all duration-200"
                      >
                        <div className="space-y-2">
                          <div className="flex justify-between items-start">
                            <h4 className="font-semibold text-sm text-slate-850 dark:text-white font-display group-hover:text-indigo-500 transition-colors">
                              {job.company}
                            </h4>
                            <span className="text-[10px] font-medium text-slate-400 flex items-center gap-0.5">
                              <CalendarIcon className="w-3 h-3" /> {job.appliedDate}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-455 font-medium">{job.role}</p>

                          <div className="flex flex-wrap gap-1.5 pt-1">
                            <div className="inline-flex items-center gap-1 text-[10px] text-slate-500 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 px-2 py-0.5 rounded-md">
                              <MapPin className="w-2.5 h-2.5" />
                              {job.location}
                            </div>
                            <div className="inline-flex items-center gap-0.5 text-[10px] text-slate-500 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 px-2 py-0.5 rounded-md">
                              <span className="font-bold text-[10px] text-slate-400 mr-0.5">
                                {job.package?.startsWith('$') || job.package?.startsWith('₹') ? '' : (currency === 'INR' ? '₹' : '$')}
                              </span>
                              {job.package}
                            </div>
                          </div>
                        </div>

                        {/* Drag indicator / dropdown arrow on hover */}
                        <div className="absolute right-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity">
                          <ChevronRight className="w-4 h-4 text-slate-400" />
                        </div>
                      </motion.div>
                    ))}

                    {colJobs.length === 0 && (
                      <div className="h-28 border border-dashed border-slate-200 dark:border-slate-900 rounded-2xl flex items-center justify-center text-xs text-slate-400">
                        No applications here.
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        // List Mode Table
        <Card hover={false} className="overflow-x-auto p-0 border border-slate-200 dark:border-slate-900/60">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-850 bg-slate-50 dark:bg-slate-900/30 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="p-4 pl-6">Company</th>
                <th className="p-4">Role</th>
                <th className="p-4">Package</th>
                <th className="p-4">Location</th>
                <th className="p-4">Date Applied</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right pr-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-850/60 text-sm">
              {filteredJobs.map((job) => (
                <tr key={job.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/10 transition-colors group">
                  <td className="p-4 pl-6 font-semibold text-slate-850 dark:text-white">{job.company}</td>
                  <td className="p-4 text-slate-600 dark:text-slate-350">{job.role}</td>
                  <td className="p-4 text-slate-500">{job.package}</td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                      <MapPin className="w-3.5 h-3.5" /> {job.location}
                    </span>
                  </td>
                  <td className="p-4 text-xs text-slate-400">{job.appliedDate}</td>
                  <td className="p-4">
                    <Badge statusType={job.status}>{job.status}</Badge>
                  </td>
                  <td className="p-4 text-right pr-6">
                    <div className="flex gap-2 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => openEditModal(job)}
                        className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(job.id, job.company)}
                        className="p-1.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/20 text-slate-400 hover:text-rose-600 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredJobs.length === 0 && (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-slate-400 text-sm">
                    No matching applications found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </Card>
      )}

      {/* Edit/Add Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg overflow-hidden rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col p-6 text-left"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-850 mb-4">
                <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white">
                  {activeJob ? `Edit ${activeJob.company} Application` : 'Add Application'}
                </h3>
                <button
                  onClick={() => setModalOpen(false)}
                  className="text-slate-450 hover:text-slate-600 dark:hover:text-white p-1 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  {/* Company */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">Company Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.company}
                      onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-850 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  {/* Role */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">Job Role *</label>
                    <input
                      type="text"
                      required
                      value={formData.role}
                      onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value }))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-850 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Package */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">Package / Salary</label>
                    <input
                      type="text"
                      placeholder="e.g. 18 - 24 (or ₹18 - ₹24 LPA)"
                      value={formData.package}
                      onChange={(e) => setFormData(prev => ({ ...prev, package: e.target.value }))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-850 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  {/* City Location */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">City / Office Location</label>
                    <input
                      type="text"
                      placeholder="e.g. Bangalore (Hybrid)"
                      value={cityInput}
                      onChange={(e) => setCityInput(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-900 text-slate-850 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  {/* State Select */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">Indian State</label>
                    <select
                      value={stateInput}
                      onChange={(e) => setStateInput(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-850 dark:text-white text-sm focus:outline-none"
                    >
                      <option value="">Select State</option>
                      {indianStates.map(state => (
                        <option key={state} value={state}>{state}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Status & Notes */}
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">Status</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value }))}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-850 dark:text-white text-sm focus:outline-none"
                    >
                      {columns.map(col => (
                        <option key={col} value={col}>{col}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">Notes / Comments</label>
                    <textarea
                      rows="3"
                      placeholder="e.g. Preparing for coding round. Recruiter is Jen."
                      value={formData.notes}
                      onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-850 dark:text-white text-sm focus:outline-none resize-none"
                    />
                  </div>
                </div>

                <div className="flex gap-3 justify-end pt-4 border-t border-slate-100 dark:border-slate-850 mt-4">
                  {activeJob && (
                    <Button
                      onClick={() => handleDelete(activeJob.id, activeJob.company)}
                      variant="danger"
                      className="mr-auto px-4 py-2"
                      iconLeft={<Trash2 className="w-4 h-4" />}
                    >
                      Delete
                    </Button>
                  )}
                  <Button
                    onClick={() => setModalOpen(false)}
                    variant="secondary"
                    className="px-4 py-2"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    className="px-6 py-2"
                  >
                    {activeJob ? 'Save Changes' : 'Create Application'}
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default JobTracker;
