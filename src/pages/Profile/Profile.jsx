import React, { useContext, useState } from 'react';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import { Badge } from '../../components/UI/Badge';
import { AuthContext } from '../../context/AuthContext';
import { NotificationContext } from '../../context/NotificationContext';
import { getDefaultProfile, indianStates } from '../../data/mockData';
import {
  User,
  Mail,
  MapPin,
  Globe,
  Plus,
  Trash2,
  Edit,
  Save,
  GraduationCap,
  Briefcase,
  Award,
  Link2
} from 'lucide-react';

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const Profile = () => {
  const { user, updateProfile } = useContext(AuthContext);
  const { showToast } = useContext(NotificationContext);

  const activeDefaultProfile = getDefaultProfile();
  const profile = user?.profile || activeDefaultProfile;

  const [editMode, setEditMode] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    name: profile.name,
    role: profile.role,
    photo: profile.photo,
    email: profile.email,
    location: profile.location || 'Bangalore, Karnataka',
    github: profile.github || '',
    linkedin: profile.linkedin || '',
    portfolio: profile.portfolio || ''
  });

  const [cityInput, setCityInput] = useState(() => {
    const loc = profile.location || 'Bangalore, Karnataka';
    const parts = loc.split(',').map(p => p.trim());
    return parts[0] || '';
  });

  const [stateInput, setStateInput] = useState(() => {
    const loc = profile.location || 'Bangalore, Karnataka';
    const parts = loc.split(',').map(p => p.trim());
    return parts[1] || '';
  });

  const [newSkill, setNewSkill] = useState('');
  const [skillsList, setSkillsList] = useState(profile.skills || []);

  const handleSave = () => {
    const finalLocation = cityInput && stateInput ? `${cityInput}, ${stateInput}` : (cityInput || stateInput || '');
    updateProfile({
      ...formData,
      location: finalLocation,
      skills: skillsList
    });
    setEditMode(false);
    showToast('Profile updated successfully!', 'success');
  };

  const handleAddSkill = () => {
    if (newSkill.trim() && !skillsList.includes(newSkill.trim())) {
      setSkillsList(prev => [...prev, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skill) => {
    setSkillsList(prev => prev.filter(s => s !== skill));
  };

  return (
    <div className="space-y-6 text-left">
      {/* Header card */}
      <Card hover={false} className="relative overflow-hidden">
        {/* Banner backround */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-80" />

        <div className="relative pt-16 flex flex-col md:flex-row items-center md:items-end justify-between gap-6">
          <div className="flex flex-col md:flex-row items-center md:items-end gap-5 text-center md:text-left">
            <img
              src={editMode ? formData.photo : profile.photo}
              alt="Avatar"
              className="w-28 h-28 rounded-2xl object-cover border-4 border-white dark:border-slate-950 shadow-md relative z-10"
            />
            <div className="space-y-1.5 pb-2">
              <h2 className="text-2xl font-extrabold font-display text-slate-900 dark:text-white">
                {profile.name}
              </h2>
              <p className="text-sm font-semibold text-indigo-500 dark:text-indigo-400">
                {profile.role}
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 text-xs text-slate-500">
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {profile.location || 'Bangalore, Karnataka'}</span>
                <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> {profile.email}</span>
              </div>
            </div>
          </div>

          <Button
            onClick={() => {
              if (editMode) {
                handleSave();
              } else {
                setEditMode(true);
              }
            }}
            variant="primary"
            className="mb-2"
            iconLeft={editMode ? <Save className="w-4 h-4" /> : <Edit className="w-4 h-4" />}
          >
            {editMode ? 'Save Profile' : 'Edit Profile'}
          </Button>
        </div>
      </Card>

      {/* Main Grid: Details Left, Skills & Socials Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Experience & Education */}
        <div className="lg:col-span-2 space-y-6">
          {/* Form fields in edit mode */}
          {editMode && (
            <Card hover={false} className="space-y-4">
              <Card.Title>Basic Information</Card.Title>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-850 dark:text-white text-xs focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500">Target Role</label>
                  <input
                    type="text"
                    value={formData.role}
                    onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-850 dark:text-white text-xs focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500">Avatar Photo URL</label>
                  <input
                    type="text"
                    value={formData.photo}
                    onChange={(e) => setFormData(prev => ({ ...prev, photo: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-850 dark:text-white text-xs focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500">City Location</label>
                  <input
                    type="text"
                    value={cityInput}
                    onChange={(e) => setCityInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-850 dark:text-white text-xs focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500">Indian State</label>
                  <select
                    value={stateInput}
                    onChange={(e) => setStateInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-850 dark:text-white text-xs focus:outline-none"
                  >
                    <option value="">Select State</option>
                    {indianStates.map(state => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </select>
                </div>
              </div>
            </Card>
          )}

          {/* Work Experience */}
          <Card hover={false} className="space-y-4">
            <h3 className="font-bold text-base font-display text-slate-850 dark:text-white flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-indigo-500" /> Work Experience
            </h3>

            <div className="relative pl-6 border-l border-slate-100 dark:border-slate-850 space-y-6">
              {profile.experience && profile.experience.map((exp, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute -left-[30px] top-1 p-1 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-lg text-indigo-500">
                    <Briefcase className="w-3.5 h-3.5" />
                  </div>
                  <div className="pl-4 space-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <h4 className="font-semibold text-sm text-slate-850 dark:text-white">{exp.role}</h4>
                      <span className="text-[10px] font-bold text-indigo-500 uppercase">{exp.period}</span>
                    </div>
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{exp.company}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-normal">{exp.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Education */}
          <Card hover={false} className="space-y-4">
            <h3 className="font-bold text-base font-display text-slate-850 dark:text-white flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-indigo-500" /> Education
            </h3>

            <div className="relative pl-6 border-l border-slate-100 dark:border-slate-850 space-y-6">
              {profile.education && profile.education.map((edu, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute -left-[30px] top-1 p-1 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-lg text-indigo-500">
                    <GraduationCap className="w-3.5 h-3.5" />
                  </div>
                  <div className="pl-4 space-y-0.5">
                    <div className="flex justify-between items-baseline">
                      <h4 className="font-semibold text-sm text-slate-850 dark:text-white">{edu.degree}</h4>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">{edu.period}</span>
                    </div>
                    <p className="text-xs text-slate-500 font-semibold">{edu.institution}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Side: Skills, Socials & Certs */}
        <div className="space-y-6">
          
          {/* Skills Badges */}
          <Card hover={false} className="space-y-4">
            <h3 className="font-bold text-sm font-display text-slate-850 dark:text-white">Core Skills</h3>
            <div className="flex flex-wrap gap-1.5">
              {skillsList.map((skill) => (
                <Badge
                  key={skill}
                  variant="primary"
                  className={`pl-2.5 ${editMode ? 'pr-1 py-1' : ''}`}
                >
                  {skill}
                  {editMode && (
                    <button
                      onClick={() => handleRemoveSkill(skill)}
                      className="ml-1 p-0.5 rounded-full hover:bg-indigo-100 dark:hover:bg-indigo-900 text-indigo-400 hover:text-indigo-600 transition-colors"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  )}
                </Badge>
              ))}
            </div>

            {editMode && (
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add skill..."
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()}
                  className="flex-grow px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-white text-xs focus:outline-none"
                />
                <Button onClick={handleAddSkill} variant="secondary" size="sm">
                  Add
                </Button>
              </div>
            )}
          </Card>

          {/* Social Links */}
          <Card hover={false} className="space-y-4">
            <h3 className="font-bold text-sm font-display text-slate-850 dark:text-white flex items-center gap-1.5">
              <Link2 className="w-4.5 h-4.5 text-indigo-500" /> Links & Socials
            </h3>

            {editMode ? (
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500">GitHub</label>
                  <input
                    type="text"
                    value={formData.github}
                    onChange={(e) => setFormData(prev => ({ ...prev, github: e.target.value }))}
                    className="w-full px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-white text-xs focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500">LinkedIn</label>
                  <input
                    type="text"
                    value={formData.linkedin}
                    onChange={(e) => setFormData(prev => ({ ...prev, linkedin: e.target.value }))}
                    className="w-full px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-white text-xs focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500">Portfolio</label>
                  <input
                    type="text"
                    value={formData.portfolio}
                    onChange={(e) => setFormData(prev => ({ ...prev, portfolio: e.target.value }))}
                    className="w-full px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-white text-xs focus:outline-none"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-3.5">
                <a
                  href={profile.github || 'https://github.com'}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-indigo-500 transition-colors"
                >
                  <GithubIcon className="w-4 h-4 text-slate-400" />
                  <span>GitHub Repository</span>
                </a>
                <a
                  href={profile.linkedin || 'https://linkedin.com'}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-indigo-500 transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4 text-slate-455" />
                  <span>LinkedIn Connections</span>
                </a>
                <a
                  href={profile.portfolio || 'https://google.com'}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-indigo-500 transition-colors"
                >
                  <Globe className="w-4 h-4 text-slate-400" />
                  <span>Personal Portfolio</span>
                </a>
              </div>
            )}
          </Card>

          {/* Certificates */}
          <Card hover={false} className="space-y-4">
            <h3 className="font-bold text-sm font-display text-slate-850 dark:text-white flex items-center gap-1.5">
              <Award className="w-4.5 h-4.5 text-indigo-500" /> Certificates
            </h3>

            <div className="space-y-3.5">
              {profile.certificates && profile.certificates.map((cert, idx) => (
                <div key={idx} className="flex gap-2.5 items-start">
                  <Award className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-0.5" />
                  <div className="space-y-0.5 text-xs">
                    <h4 className="font-semibold text-slate-800 dark:text-slate-200 leading-normal">{cert.title}</h4>
                    <p className="text-[10px] text-slate-500">{cert.issuer} • {cert.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

        </div>

      </div>

    </div>
  );
};

export default Profile;
