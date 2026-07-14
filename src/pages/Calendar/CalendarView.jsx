import React, { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import { Badge } from '../../components/UI/Badge';
import { getMockCalendarEvents } from '../../data/mockData';
import { AuthContext } from '../../context/AuthContext';
import { authService } from '../../services/firebase';
import {
  Calendar as CalendarIcon,
  Plus,
  X,
  MapPin,
  Clock,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Filter
} from 'lucide-react';

export const CalendarView = () => {
  const { user } = useContext(AuthContext);
  const [events, setEvents] = useState([]);

  // Load events on mount or user changes
  useEffect(() => {
    const loadEvents = async () => {
      if (user && authService.isRealFirebase) {
        const firestoreEvents = await authService.getUserEvents(user.uid);
        if (firestoreEvents) {
          setEvents(firestoreEvents);
          return;
        }
      }
      
      const saved = localStorage.getItem('devhire_calendar_events');
      setEvents(saved ? JSON.parse(saved) : getMockCalendarEvents());
    };
    loadEvents();
  }, [user]);

  // Sync events on change
  useEffect(() => {
    if (events && events.length > 0) {
      localStorage.setItem('devhire_calendar_events', JSON.stringify(events));
      if (user && authService.isRealFirebase) {
        authService.saveUserEvents(user.uid, events);
      }
    }
  }, [events, user]);

  const [activeFilter, setActiveFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState('2026-07-02');

  // Form local state
  const [formData, setFormData] = useState({
    title: '',
    type: 'Interview',
    time: '10:00 AM',
    date: '2026-07-02'
  });

  // Calendar dates details: July 2026 starts on Wednesday, 31 days
  // Grid dates will include previous month tail and next month start
  // July 2026 starts on Wednesday (index 3). Days: 31.
  const daysInMonth = 31;
  const startDayOffset = 3; // Wednesday offset (Sun=0, Mon=1, Tue=2, Wed=3)
  
  // Build calendar matrix (5 rows of 7 days)
  const calendarCells = [];
  
  // Previous month cells (June has 30 days)
  for (let i = startDayOffset - 1; i >= 0; i--) {
    const day = 30 - i;
    calendarCells.push({
      dateString: `2026-06-${day}`,
      dayNum: day,
      isCurrentMonth: false
    });
  }

  // Current month cells (July)
  for (let i = 1; i <= daysInMonth; i++) {
    const dayStr = i < 10 ? `0${i}` : `${i}`;
    calendarCells.push({
      dateString: `2026-07-${dayStr}`,
      dayNum: i,
      isCurrentMonth: true
    });
  }

  // Next month cells (August)
  const remainingCells = 35 - calendarCells.length;
  for (let i = 1; i <= remainingCells; i++) {
    const dayStr = i < 10 ? `0${i}` : `${i}`;
    calendarCells.push({
      dateString: `2026-08-${dayStr}`,
      dayNum: i,
      isCurrentMonth: false
    });
  }

  const filters = ['All', 'Interview', 'Deadline', 'Coding Contest', 'Placement Drives', 'Tasks'];

  const handleCellClick = (dateStr) => {
    setSelectedDate(dateStr);
    setFormData(prev => ({ ...prev, date: dateStr }));
    setModalOpen(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.title) return;

    // Resolve color mapping based on event type
    const colors = {
      'Interview': 'bg-indigo-500/20 text-indigo-500 border-indigo-500/30',
      'Deadline': 'bg-amber-500/20 text-amber-500 border-amber-500/30',
      'Coding Contest': 'bg-emerald-500/20 text-emerald-500 border-emerald-500/30',
      'Placement Drives': 'bg-rose-500/20 text-rose-500 border-rose-500/30',
      'Tasks': 'bg-sky-500/20 text-sky-500 border-sky-500/30'
    };

    const newEvent = {
      id: 'ev-' + Date.now(),
      title: formData.title,
      type: formData.type,
      time: formData.time,
      date: formData.date,
      color: colors[formData.type] || 'bg-slate-500/20 text-slate-500'
    };

    const updated = [...events, newEvent];
    setEvents(updated);
    localStorage.setItem('devhire_calendar_events', JSON.stringify(updated));
    setModalOpen(false);
    setFormData({ title: '', type: 'Interview', time: '10:00 AM', date: '2026-07-02' });
  };

  const filteredEvents = activeFilter === 'All'
    ? events
    : events.filter(ev => ev.type === activeFilter);

  const getEventsForDate = (dateStr) => {
    return filteredEvents.filter(ev => ev.date === dateStr);
  };

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="space-y-6 text-left">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            Hiring Calendar <CalendarIcon className="w-7 h-7 text-indigo-500" />
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Keep track of interviews, assessment deadlines, contest dates, and prep tasks.
          </p>
        </div>
        <Button onClick={() => handleCellClick('2026-07-02')} variant="primary" iconLeft={<Plus className="w-4 h-4" />}>
          Add Event
        </Button>
      </div>

      {/* Filter and Month navigation */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-2xl glass-panel">
        {/* Filter categories */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          <Filter className="w-4.5 h-4.5 text-slate-400 flex-shrink-0" />
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                activeFilter === filter
                  ? 'bg-indigo-500 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-900 text-slate-500 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Month selector */}
        <div className="flex items-center gap-4 self-end md:self-auto">
          <button className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-slate-800 dark:hover:text-white transition-colors">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="font-bold text-sm text-slate-800 dark:text-slate-200 font-display">July 2026</span>
          <button className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-slate-800 dark:hover:text-white transition-colors">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Calendar Grid Container */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* 35-Day Grid Board */}
        <Card hover={false} className="lg:col-span-3 p-4 overflow-x-auto">
          <div className="min-w-[700px] space-y-2">
            {/* Days of the week */}
            <div className="grid grid-cols-7 gap-2 text-center pb-2 border-b border-slate-100 dark:border-slate-850">
              {weekdays.map(day => (
                <span key={day} className="text-xs font-bold text-slate-400 uppercase tracking-wide py-1">{day}</span>
              ))}
            </div>

            {/* Date cells */}
            <div className="grid grid-cols-7 gap-2">
              {calendarCells.map((cell, idx) => {
                const dayEvents = getEventsForDate(cell.dateString);
                const isToday = cell.dateString === '2026-07-02';
                
                return (
                  <div
                    key={idx}
                    onClick={() => handleCellClick(cell.dateString)}
                    className={`h-24 p-2 rounded-2xl border flex flex-col justify-between cursor-pointer transition-all ${
                      isToday 
                        ? 'border-indigo-500 bg-indigo-500/5 shadow-sm' 
                        : 'border-slate-200/60 dark:border-slate-850 bg-white/40 dark:bg-slate-900/10 hover:border-slate-400 dark:hover:border-slate-700'
                    } ${
                      cell.isCurrentMonth ? '' : 'opacity-40'
                    }`}
                  >
                    {/* Date number */}
                    <div className="flex justify-between items-center">
                      <span className={`text-xs font-semibold ${
                        isToday ? 'text-indigo-500 font-bold bg-indigo-100 dark:bg-indigo-950 w-5 h-5 flex items-center justify-center rounded-full' : 'text-slate-700 dark:text-slate-300'
                      }`}>{cell.dayNum}</span>
                    </div>

                    {/* Events items inside cell */}
                    <div className="space-y-1 max-h-[50px] overflow-y-auto">
                      {dayEvents.slice(0, 2).map((ev) => (
                        <div
                          key={ev.id}
                          className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md border truncate ${ev.color}`}
                        >
                          {ev.title}
                        </div>
                      ))}
                      {dayEvents.length > 2 && (
                        <div className="text-[8px] font-semibold text-slate-400 text-center">
                          +{dayEvents.length - 2} more
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Card>

        {/* Right Side: Detailed Upcoming Events List */}
        <div className="space-y-6">
          <Card hover={false} className="space-y-4">
            <h3 className="font-bold text-sm font-display text-slate-850 dark:text-white flex items-center gap-1.5">
              <Clock className="w-4.5 h-4.5 text-indigo-500" /> Coming Schedule
            </h3>
            
            <div className="space-y-3">
              {filteredEvents.length > 0 ? (
                filteredEvents.slice(0, 5).map((ev) => (
                  <div key={ev.id} className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-2xl text-xs space-y-2">
                    <div className="flex justify-between items-start">
                      <h4 className="font-semibold text-slate-850 dark:text-white leading-normal truncate max-w-[130px]">{ev.title}</h4>
                      <Badge variant="primary" className="text-[8px] px-1.5 py-0.1">{ev.type}</Badge>
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-slate-450 mt-1">
                      <span>{ev.date}</span>
                      <span className="flex items-center gap-0.5"><Clock className="w-3 h-3" /> {ev.time}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-8 text-center text-xs text-slate-400">
                  No upcoming items found.
                </div>
              )}
            </div>
          </Card>
        </div>

      </div>

      {/* Add Event Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md overflow-hidden rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col p-6"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-850 mb-4">
                <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white">Schedule Hiring Item</h3>
                <button onClick={() => setModalOpen(false)} className="text-slate-450 hover:text-white p-1 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500">Event Title *</label>
                  <input
                    type="text"
                    required
                    placeholder={localStorage.getItem('devhire_region') === 'us' ? "e.g. Stripe Technical Panel" : "e.g. Razorpay Technical Panel"}
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-850 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">Event Type</label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
                      className="w-full px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none"
                    >
                      <option value="Interview">Interview</option>
                      <option value="Deadline">Deadline</option>
                      <option value="Coding Contest">Coding Contest</option>
                      <option value="Placement Drives">Placement Drive</option>
                      <option value="Tasks">Task</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">Time</label>
                    <input
                      type="text"
                      placeholder="e.g. 10:00 AM"
                      value={formData.time}
                      onChange={(e) => setFormData(prev => ({ ...prev, time: e.target.value }))}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-850 dark:text-white text-sm focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500">Date</label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none"
                  />
                </div>

                <div className="flex gap-3 justify-end pt-4 border-t border-slate-100 dark:border-slate-850 mt-4">
                  <Button onClick={() => setModalOpen(false)} variant="secondary" className="px-4 py-2 text-xs">
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary" className="px-6 py-2 text-xs">
                    Schedule Event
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

export default CalendarView;
