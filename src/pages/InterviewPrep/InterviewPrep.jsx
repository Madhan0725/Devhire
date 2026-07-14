import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import { Badge } from '../../components/UI/Badge';
import { getMockQuestions } from '../../data/mockData';
import {
  GraduationCap,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Play,
  Clock,
  Sparkles,
  ArrowRight,
  RefreshCw
} from 'lucide-react';

export const InterviewPrep = () => {
  const [questions, setQuestions] = useState(() => {
    const saved = localStorage.getItem('devhire_prep_questions');
    return saved ? JSON.parse(saved) : getMockQuestions();
  });

  const [activeCategory, setActiveCategory] = useState('All');
  const [expandedQuestion, setExpandedQuestion] = useState(null);

  // Mock Interview simulator states
  const [simActive, setSimActive] = useState(false);
  const [simQuestion, setSimQuestion] = useState(null);
  const [simAnswer, setSimAnswer] = useState('');
  const [simFeedback, setSimFeedback] = useState(null);
  const [simLoading, setSimLoading] = useState(false);
  const [simTime, setSimTime] = useState(120); // 2 minutes in seconds

  useEffect(() => {
    localStorage.setItem('devhire_prep_questions', JSON.stringify(questions));
  }, [questions]);

  // Timer logic for mock interview simulation
  useEffect(() => {
    let timer;
    if (simActive && simTime > 0 && !simFeedback) {
      timer = setTimeout(() => setSimTime(prev => prev - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [simActive, simTime, simFeedback]);

  // Bookmarking Toggle
  const toggleBookmark = (id) => {
    setQuestions(prev => prev.map(q => q.id === id ? { ...q, bookmarked: !q.bookmarked } : q));
  };

  // Completion Toggle
  const toggleCompleted = (id) => {
    setQuestions(prev => prev.map(q => q.id === id ? { ...q, completed: !q.completed } : q));
  };

  const categories = ['All', 'Technical', 'HR', 'Coding', 'Behavioral'];

  // Calculations
  const filteredQuestions = activeCategory === 'All'
    ? questions
    : questions.filter(q => q.category === activeCategory);

  const completedCount = questions.filter(q => q.completed).length;
  const bookmarksCount = questions.filter(q => q.bookmarked).length;
  const progressPercent = Math.round((completedCount / questions.length) * 100);

  // Mock Interview Start
  const startSimulation = () => {
    // Pick a random question
    const randQ = questions[Math.floor(Math.random() * questions.length)];
    setSimQuestion(randQ);
    setSimAnswer('');
    setSimFeedback(null);
    setSimTime(120);
    setSimActive(true);
  };

  const submitSimAnswer = () => {
    if (!simAnswer.trim()) return;
    setSimLoading(true);

    setTimeout(() => {
      setSimFeedback({
        score: 85,
        review: "Excellent response! You touched on key concepts and structure your points well. To improve, use the STAR format more explicitly and mention how you evaluated the performance trade-offs.",
        strongPoints: "Clear technical description, good pacing.",
        missingPoints: "Didn't quantify output/achievements in the final statement."
      });
      setSimLoading(false);
    }, 1500);
  };

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const remaining = secs % 60;
    return `${mins}:${remaining < 10 ? '0' : ''}${remaining}`;
  };

  return (
    <div className="space-y-6 text-left">
      {/* Title Block */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            Interview Preparation <GraduationCap className="w-7 h-7 text-indigo-500" />
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Practice conceptual questions, review bookmarks, and run AI-assessed mock interviews.
          </p>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card hover={true} className="flex items-center gap-5">
          <div className="relative w-16 h-16 flex items-center justify-center flex-shrink-0">
            <svg className="w-full h-full -rotate-90">
              <circle cx="32" cy="32" r="26" className="stroke-slate-100 dark:stroke-slate-800" strokeWidth="5" fill="transparent" />
              <circle cx="32" cy="32" r="26" className="stroke-indigo-500" strokeWidth="5" fill="transparent" strokeDasharray="163.3" strokeDashoffset={163.3 - (163.3 * progressPercent) / 100} strokeLinecap="round" />
            </svg>
            <span className="absolute text-xs font-bold text-slate-800 dark:text-white">{progressPercent}%</span>
          </div>
          <div>
            <h4 className="font-semibold text-sm text-slate-800 dark:text-slate-200">Study Progress</h4>
            <p className="text-xs text-slate-500 mt-0.5">{completedCount} of {questions.length} completed</p>
          </div>
        </Card>

        <Card hover={true} className="flex items-center gap-5">
          <div className="p-3.5 rounded-2xl bg-amber-500/10 text-amber-500">
            <Bookmark className="w-6 h-6 fill-amber-500/10" />
          </div>
          <div>
            <h4 className="font-semibold text-sm text-slate-800 dark:text-slate-200">Bookmarks</h4>
            <p className="text-xs text-slate-500 mt-0.5">{bookmarksCount} questions pinned</p>
          </div>
        </Card>

        <Card hover={true} className="flex items-center justify-between">
          <div className="space-y-1">
            <h4 className="font-semibold text-sm text-slate-800 dark:text-slate-200">Mock Simulator</h4>
            <p className="text-xs text-slate-500">Practice live response times</p>
          </div>
          <Button onClick={startSimulation} variant="primary" size="sm" iconLeft={<Play className="w-3.5 h-3.5 fill-white" />}>
            Start Mock
          </Button>
        </Card>
      </div>

      {/* Main Grid: Question Board Left, Simulation Sandbox Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Category tabs and questions */}
        <div className="lg:col-span-2 space-y-4">
          {/* Tabs */}
          <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setExpandedQuestion(null);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeCategory === cat
                    ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Question cards list */}
          <div className="space-y-3">
            {filteredQuestions.map((q) => {
              const isExpanded = expandedQuestion === q.id;
              return (
                <Card
                  key={q.id}
                  hover={false}
                  className={`p-5 transition-all duration-200 ${
                    isExpanded ? 'border-indigo-500/30' : ''
                  }`}
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex items-start gap-3">
                      <button
                        onClick={() => toggleCompleted(q.id)}
                        className={`mt-0.5 p-0.5 rounded-lg border transition-colors ${
                          q.completed
                            ? 'bg-emerald-500 border-emerald-500 text-white'
                            : 'border-slate-300 dark:border-slate-800 text-transparent hover:border-indigo-500'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4 fill-current" />
                      </button>
                      <div>
                        <h4 className="font-semibold text-sm sm:text-base text-slate-850 dark:text-white font-display">
                          {q.question}
                        </h4>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant="primary" className="text-[9px] px-2">{q.category}</Badge>
                          <span className={`text-[10px] font-bold uppercase ${
                            q.difficulty === 'Easy' ? 'text-emerald-500' :
                            q.difficulty === 'Medium' ? 'text-amber-500' : 'text-rose-500'
                          }`}>{q.difficulty}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <button
                        onClick={() => toggleBookmark(q.id)}
                        className="text-slate-400 hover:text-amber-500 transition-colors p-1"
                      >
                        {q.bookmarked ? (
                          <BookmarkCheck className="w-4.5 h-4.5 text-amber-500 fill-amber-500/10" />
                        ) : (
                          <Bookmark className="w-4.5 h-4.5" />
                        )}
                      </button>
                      <button
                        onClick={() => setExpandedQuestion(isExpanded ? null : q.id)}
                        className="text-slate-400 hover:text-slate-650 dark:hover:text-white p-1"
                      >
                        {isExpanded ? <ChevronUp className="w-4.5 h-4.5" /> : <ChevronDown className="w-4.5 h-4.5" />}
                      </button>
                    </div>
                  </div>

                  {/* Expandable answer panel */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-850/60">
                          <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Ideal Answer Key</h5>
                          <p className="text-xs sm:text-sm text-slate-650 dark:text-slate-300 leading-relaxed font-medium bg-slate-50 dark:bg-slate-900/40 p-4.5 rounded-2xl border border-slate-150 dark:border-slate-850">
                            {q.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Right Side: Mock Interview Simulator Sandbox */}
        <div className="space-y-6">
          <Card hover={false} className="border border-slate-200 dark:border-slate-900/60">
            <h3 className="font-bold text-sm font-display text-slate-850 dark:text-white flex items-center gap-1.5 mb-4">
              <Sparkles className="w-4.5 h-4.5 text-violet-500 fill-violet-500/10" /> Mock Sandbox
            </h3>

            {!simActive ? (
              <div className="text-center py-8 space-y-4">
                <div className="p-3 w-12 h-12 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-500 rounded-full mx-auto">
                  <Play className="w-6 h-6 fill-indigo-500/10" />
                </div>
                <div>
                  <h4 className="font-semibold text-xs text-slate-800 dark:text-slate-200">Start quick mock drill</h4>
                  <p className="text-[10px] text-slate-500 mt-1 max-w-[200px] mx-auto">
                    Scans questions, starts a timer, and gives constructive AI reviews on your response.
                  </p>
                </div>
                <Button onClick={startSimulation} variant="primary" size="sm">
                  Launch Sandbox
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-slate-100/50 dark:bg-slate-900/40 px-3 py-2 rounded-xl border border-slate-150 dark:border-slate-850">
                  <span className="text-[10px] font-bold text-indigo-500 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {formatTime(simTime)}
                  </span>
                  <button
                    onClick={() => setSimActive(false)}
                    className="text-[10px] font-bold text-slate-400 hover:text-rose-500 transition-colors"
                  >
                    Exit Drill
                  </button>
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] font-bold text-slate-450 uppercase tracking-wide">Question</span>
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-normal">
                    {simQuestion?.question}
                  </p>
                </div>

                {!simFeedback ? (
                  <div className="space-y-3">
                    <textarea
                      rows="4"
                      required
                      placeholder="Type your response here..."
                      value={simAnswer}
                      onChange={(e) => setSimAnswer(e.target.value)}
                      disabled={simTime === 0 || simLoading}
                      className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-850 dark:text-white text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-none"
                    />
                    <Button
                      onClick={submitSimAnswer}
                      disabled={!simAnswer.trim()}
                      loading={simLoading}
                      variant="primary"
                      className="w-full py-2 text-xs"
                      iconRight={<ArrowRight className="w-3.5 h-3.5" />}
                    >
                      Get AI Feedback
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3 pt-3 border-t border-slate-150 dark:border-slate-850">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-450 uppercase tracking-wide">AI Grader Output</span>
                      <Badge variant="success" className="text-[9px] px-2">{simFeedback.score}/100</Badge>
                    </div>

                    <div className="p-3 bg-indigo-50/20 dark:bg-indigo-950/5 rounded-xl border border-indigo-500/10">
                      <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed">
                        {simFeedback.review}
                      </p>
                    </div>

                    <div className="space-y-1.5 text-[10px]">
                      <div className="flex items-start gap-1">
                        <span className="text-emerald-500 font-bold">✓</span>
                        <p className="text-slate-500"><strong className="text-slate-700 dark:text-slate-350">Strengths:</strong> {simFeedback.strongPoints}</p>
                      </div>
                      <div className="flex items-start gap-1">
                        <span className="text-amber-500 font-bold">!</span>
                        <p className="text-slate-500"><strong className="text-slate-700 dark:text-slate-350">Gaps:</strong> {simFeedback.missingPoints}</p>
                      </div>
                    </div>

                    <Button onClick={startSimulation} variant="secondary" className="w-full py-2 text-xs" iconLeft={<RefreshCw className="w-3.5 h-3.5" />}>
                      Try Another
                    </Button>
                  </div>
                )}
              </div>
            )}
          </Card>
        </div>

      </div>

    </div>
  );
};

export default InterviewPrep;
