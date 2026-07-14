import React, { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import { Badge } from '../../components/UI/Badge';
import { AuthContext } from '../../context/AuthContext';
import { NotificationContext } from '../../context/NotificationContext';
import { apiService } from '../../services/apiService';
import {
  FileText,
  Upload,
  Plus,
  Trash2,
  Download,
  CheckCircle2,
  Sparkles,
  RefreshCw,
  Eye,
  Edit3
} from 'lucide-react';

export const ResumeBuilder = () => {
  const { user, updateProfile } = useContext(AuthContext);
  const { showToast } = useContext(NotificationContext);

  const [activeTab, setActiveTab] = useState('edit'); // 'edit' or 'preview'
  const [resumeFile, setResumeFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [grading, setGrading] = useState(false);
  const [atsData, setAtsData] = useState({
    score: 75,
    strength: 'Good',
    atsCompatibility: 73,
    suggestions: []
  });

  // Local state for the editable fields (pre-loaded from auth user or default profile)
  const [profileData, setProfileData] = useState({
    name: user?.profile?.name || '',
    role: user?.profile?.role || '',
    skills: user?.profile?.skills || [],
    experience: user?.profile?.experience || [],
    education: user?.profile?.education || []
  });

  const [newSkill, setNewSkill] = useState('');

  // Re-calculate ATS score when skills or details change
  const triggerATSScan = async () => {
    setGrading(true);
    try {
      const result = await apiService.gradeResume(profileData);
      setAtsData(result);
      showToast('ATS Compatibility Score updated!', 'success');
    } catch (e) {
      showToast('Error calculating ATS score.', 'error');
    } finally {
      setGrading(false);
    }
  };

  useEffect(() => {
    triggerATSScan();
  }, [profileData.skills]);

  // File Upload Handler
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setResumeFile(file);
      setUploading(true);
      showToast('Uploading resume file...', 'info');
      
      // Simulate scanning
      setTimeout(() => {
        setUploading(false);
        showToast('Resume uploaded and scanned by AI successfully!', 'success');
        // Boost score slightly due to file upload
        setAtsData(prev => ({
          ...prev,
          score: 88,
          strength: 'Strong',
          atsCompatibility: 86
        }));
      }, 2000);
    }
  };

  // Add Skill
  const handleAddSkill = () => {
    if (newSkill.trim() && !profileData.skills.includes(newSkill.trim())) {
      const updatedSkills = [...profileData.skills, newSkill.trim()];
      setProfileData(prev => ({ ...prev, skills: updatedSkills }));
      updateProfile({ skills: updatedSkills });
      setNewSkill('');
    }
  };

  // Delete Skill
  const handleRemoveSkill = (skill) => {
    const updatedSkills = profileData.skills.filter(s => s !== skill);
    setProfileData(prev => ({ ...prev, skills: updatedSkills }));
    updateProfile({ skills: updatedSkills });
  };

  // Add suggestion skill
  const handleAddSuggestedSkill = (skill) => {
    const updatedSkills = [...profileData.skills, skill];
    setProfileData(prev => ({ ...prev, skills: updatedSkills }));
    updateProfile({ skills: updatedSkills });
    showToast(`Added ${skill} to skills!`, 'success');
  };

  // Update Work Experience field
  const handleExperienceChange = (index, field, value) => {
    const updatedExp = [...profileData.experience];
    updatedExp[index][field] = value;
    setProfileData(prev => ({ ...prev, experience: updatedExp }));
    updateProfile({ experience: updatedExp });
  };

  // Add Work Experience
  const handleAddExperience = () => {
    const newExp = { company: '', role: '', period: '', details: '' };
    const updatedExp = [...profileData.experience, newExp];
    setProfileData(prev => ({ ...prev, experience: updatedExp }));
    updateProfile({ experience: updatedExp });
  };

  // Remove Work Experience
  const handleRemoveExperience = (index) => {
    const updatedExp = profileData.experience.filter((_, idx) => idx !== index);
    setProfileData(prev => ({ ...prev, experience: updatedExp }));
    updateProfile({ experience: updatedExp });
  };

  // Simulate PDF Download
  const handleDownloadPDF = () => {
    showToast('Preparing PDF download...', 'info');
    setTimeout(() => {
      // Create a print job specifically targeted for resume
      window.print();
      showToast('PDF downloaded successfully!', 'success');
    }, 1000);
  };

  return (
    <div className="space-y-6 text-left">
      {/* Title block */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
            Resume Builder
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Create, edit, and optimize your resume for applicant tracking systems (ATS).
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            onClick={() => setActiveTab(activeTab === 'edit' ? 'preview' : 'edit')}
            variant="secondary"
            iconLeft={activeTab === 'edit' ? <Eye className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
          >
            {activeTab === 'edit' ? 'Preview Resume' : 'Edit Resume'}
          </Button>
          <Button
            onClick={handleDownloadPDF}
            variant="primary"
            iconLeft={<Download className="w-4 h-4" />}
          >
            Download PDF
          </Button>
        </div>
      </div>

      {/* Grid: Editor/Preview on Left, AI metrics on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Canvas (Left) */}
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence mode="wait">
            {activeTab === 'edit' ? (
              <motion.div
                key="edit-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* Upload File */}
                <Card hover={false} className="border-dashed border-2 border-slate-200 dark:border-slate-800">
                  <div className="flex flex-col items-center justify-center py-6 text-center">
                    <div className="p-3 bg-indigo-50 dark:bg-indigo-950/20 rounded-2xl mb-3 text-indigo-500">
                      {uploading ? (
                        <RefreshCw className="w-8 h-8 animate-spin" />
                      ) : (
                        <Upload className="w-8 h-8" />
                      )}
                    </div>
                    <h3 className="font-semibold text-slate-800 dark:text-slate-200">
                      {resumeFile ? `Selected: ${resumeFile.name}` : 'Upload existing resume'}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs">
                      Drag and drop PDF/Word file to pre-fill details or check ATS score. Max size 5MB.
                    </p>
                    <label className="mt-4 cursor-pointer">
                      <span className="px-4 py-2 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-350 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
                        Select File
                      </span>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </Card>

                {/* Profile Information */}
                <Card hover={false}>
                  <Card.Header>
                    <Card.Title>Personal Info</Card.Title>
                  </Card.Header>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-500">Name</label>
                      <input
                        type="text"
                        value={profileData.name}
                        onChange={(e) => {
                          setProfileData(prev => ({ ...prev, name: e.target.value }));
                          updateProfile({ name: e.target.value });
                        }}
                        className="w-full px-4.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-500">Target Role</label>
                      <input
                        type="text"
                        value={profileData.role}
                        onChange={(e) => {
                          setProfileData(prev => ({ ...prev, role: e.target.value }));
                          updateProfile({ role: e.target.value });
                        }}
                        className="w-full px-4.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                </Card>

                {/* Skills Section */}
                <Card hover={false}>
                  <Card.Header>
                    <Card.Title>Skills & Keywords</Card.Title>
                    <Card.Description>Adding industry terms improves your ATS score</Card.Description>
                  </Card.Header>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {profileData.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="primary"
                        className="pl-3 pr-1.5 py-1 text-sm rounded-xl flex items-center gap-1 group"
                      >
                        {skill}
                        <button
                          onClick={() => handleRemoveSkill(skill)}
                          className="p-0.5 rounded-full hover:bg-indigo-100 dark:hover:bg-indigo-900 text-indigo-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-200 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Add a skill (e.g. Docker, Kubernetes)"
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()}
                      className="flex-grow px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-850 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                    <Button onClick={handleAddSkill} variant="secondary" iconLeft={<Plus className="w-4 h-4" />}>
                      Add
                    </Button>
                  </div>
                </Card>

                {/* Experience Section */}
                <Card hover={false}>
                  <div className="flex justify-between items-center mb-4">
                    <Card.Title>Work Experience</Card.Title>
                    <Button onClick={handleAddExperience} variant="secondary" size="sm" iconLeft={<Plus className="w-3.5 h-3.5" />}>
                      Add Role
                    </Button>
                  </div>

                  <div className="space-y-4">
                    {profileData.experience.map((exp, index) => (
                      <div key={index} className="p-4 border border-slate-100 dark:border-slate-800/80 rounded-2xl relative space-y-3">
                        <button
                          onClick={() => handleRemoveExperience(index)}
                          className="absolute right-4 top-4 text-slate-400 hover:text-rose-500 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div className="space-y-1">
                            <label className="text-xs font-semibold text-slate-500">Company</label>
                            <input
                              type="text"
                              value={exp.company}
                              onChange={(e) => handleExperienceChange(index, 'company', e.target.value)}
                              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-xs font-semibold text-slate-500">Role</label>
                            <input
                              type="text"
                              value={exp.role}
                              onChange={(e) => handleExperienceChange(index, 'role', e.target.value)}
                              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-xs font-semibold text-slate-500">Period</label>
                            <input
                              type="text"
                              value={exp.period}
                              onChange={(e) => handleExperienceChange(index, 'period', e.target.value)}
                              placeholder="e.g. 2024 - Present"
                              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none"
                            />
                          </div>
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-slate-500">Details / Achievements</label>
                          <textarea
                            rows="2"
                            value={exp.details}
                            onChange={(e) => handleExperienceChange(index, 'details', e.target.value)}
                            placeholder="e.g. Led redesign of core dashboard page, increasing load times by 20%."
                            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none resize-none"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ) : (
              // Resume Preview Sheet (Styled to match print layouts)
              <motion.div
                key="preview-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                id="resume-print-area"
                className="bg-white text-slate-900 p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-6"
              >
                {/* Print specific stylesheet */}
                <style dangerouslySetInnerHTML={{__html: `
                  @media print {
                    body * {
                      visibility: hidden;
                    }
                    #resume-print-area, #resume-print-area * {
                      visibility: visible;
                    }
                    #resume-print-area {
                      position: absolute;
                      left: 0;
                      top: 0;
                      width: 100%;
                      padding: 0;
                      border: none;
                      box-shadow: none;
                    }
                  }
                `}} />

                {/* Header */}
                <div className="text-center space-y-1.5 pb-6 border-b border-slate-250">
                  <h2 className="text-3xl font-extrabold font-display tracking-tight text-slate-900">{profileData.name || 'Alex Rivera'}</h2>
                  <p className="text-indigo-600 font-semibold uppercase text-xs tracking-wider">{profileData.role || 'Senior Frontend Engineer'}</p>
                  <p className="text-xs text-slate-500">{user?.email || 'alex.rivera@devhire.io'} • {user?.profile?.location || 'Bangalore, Karnataka'}</p>
                </div>

                {/* Experience */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 border-b border-slate-100 pb-1 text-left">Experience</h3>
                  <div className="space-y-4">
                    {profileData.experience.map((exp, idx) => (
                      <div key={idx} className="space-y-1.5 text-left">
                        <div className="flex justify-between items-baseline">
                          <h4 className="font-semibold text-slate-800">{exp.role} at <strong className="text-slate-950 font-bold">{exp.company}</strong></h4>
                          <span className="text-xs text-slate-500">{exp.period}</span>
                        </div>
                        <p className="text-xs text-slate-600 leading-normal">{exp.details}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 border-b border-slate-100 pb-1 text-left">Technical Skills</h3>
                  <div className="flex flex-wrap gap-1.5 text-left">
                    {profileData.skills.map((skill) => (
                      <span key={skill} className="px-2.5 py-1 bg-slate-100 rounded-lg text-xs font-semibold text-slate-800">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* AI Grader Sidebar (Right) */}
        <div className="space-y-6">
          
          {/* Compatibility score wheel */}
          <Card hover={false} className="text-center space-y-4">
            <h3 className="font-semibold font-display text-slate-900 dark:text-white flex items-center justify-center gap-1.5">
              <Sparkles className="w-5 h-5 text-violet-500" /> AI Resume Score
            </h3>

            {/* Score circle */}
            <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
              <svg className="w-full h-full -rotate-90">
                <circle
                  cx="72"
                  cy="72"
                  r="58"
                  className="stroke-slate-100 dark:stroke-slate-800/80"
                  strokeWidth="10"
                  fill="transparent"
                />
                <circle
                  cx="72"
                  cy="72"
                  r="58"
                  className={`${
                    atsData.score > 85 ? 'stroke-emerald-500' :
                    atsData.score > 70 ? 'stroke-amber-500' : 'stroke-rose-500'
                  } transition-all duration-500`}
                  strokeWidth="10"
                  fill="transparent"
                  strokeDasharray="364.4"
                  strokeDashoffset={364.4 - (364.4 * atsData.score) / 100}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-4xl font-extrabold font-display text-slate-900 dark:text-white">
                  {grading ? <RefreshCw className="w-6 h-6 animate-spin text-slate-400" /> : atsData.score}
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase mt-0.5">Compatibility</span>
              </div>
            </div>

            {/* Score details */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-100 dark:border-slate-800/50">
                <p className="text-[10px] text-slate-400 uppercase font-semibold">Strength</p>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-0.5">{atsData.strength}</p>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-100 dark:border-slate-800/50">
                <p className="text-[10px] text-slate-400 uppercase font-semibold">ATS Fit</p>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-0.5">{atsData.atsCompatibility}%</p>
              </div>
            </div>
          </Card>

          {/* Missing Skills Suggestions */}
          <Card hover={false} className="space-y-4">
            <h3 className="font-semibold font-display text-slate-900 dark:text-white">Suggested Skills</h3>
            <p className="text-xs text-slate-500">Adding these increases your compatibility for <strong className="text-slate-700 dark:text-slate-300">{profileData.role || 'this role'}</strong>:</p>
            
            <div className="space-y-2">
              {[
                { name: 'GraphQL', scoreBoost: '+5%' },
                { name: 'Docker', scoreBoost: '+4%' },
                { name: 'System Design', scoreBoost: '+3%' },
                { name: 'CI/CD Pipelines', scoreBoost: '+3%' }
              ].filter(skillObj => !profileData.skills.includes(skillObj.name)).map((skillObj) => (
                <div key={skillObj.name} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-850">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{skillObj.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-emerald-500 font-bold">{skillObj.scoreBoost}</span>
                    <button
                      onClick={() => handleAddSuggestedSkill(skillObj.name)}
                      className="p-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-900 text-indigo-500 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* AI Optimizer Checklist */}
          <Card hover={false} className="space-y-4">
            <h3 className="font-semibold font-display text-slate-900 dark:text-white">AI Checklist</h3>
            <div className="space-y-3">
              {atsData.suggestions.map((suggestion) => (
                <div key={suggestion.id} className="flex items-start gap-2.5 text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <p className="text-slate-650 dark:text-slate-350 leading-relaxed">{suggestion.text}</p>
                </div>
              ))}
              {atsData.suggestions.length === 0 && (
                <div className="py-2 text-center text-xs text-slate-400">
                  Adding skills will scan and populate recommendations.
                </div>
              )}
            </div>
          </Card>

        </div>

      </div>

    </div>
  );
};

export default ResumeBuilder;
