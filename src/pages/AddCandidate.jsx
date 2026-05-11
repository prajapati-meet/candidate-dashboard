import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCandidates } from '../context/CandidateContext';
import { SKILLS_LIST, STATUSES } from '../data/candidates';

const INITIAL = {
  name: '', email: '', phone: '', college: '', degree: '',
  graduationYear: '', skills: [], status: 'Applied',
  bio: '', github: '', linkedin: '', portfolio: '', location: '', gpa: '', experience: '',
};

function validate(fields) {
  const errors = {};
  if (!fields.name.trim()) errors.name = 'Full name is required';
  else if (fields.name.trim().length < 3) errors.name = 'Name must be at least 3 characters';

  if (!fields.email.trim()) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) errors.email = 'Enter a valid email address';

  if (!fields.phone.trim()) errors.phone = 'Phone number is required';
  else if (!/^\+?[\d\s\-]{7,15}$/.test(fields.phone)) errors.phone = 'Enter a valid phone number';

  if (!fields.college.trim()) errors.college = 'College name is required';
  if (!fields.degree.trim()) errors.degree = 'Degree is required';

  if (!fields.graduationYear) errors.graduationYear = 'Graduation year is required';
  else if (fields.graduationYear < 2020 || fields.graduationYear > 2030) errors.graduationYear = 'Enter a year between 2020–2030';

  if (fields.skills.length === 0) errors.skills = 'Select at least one skill';

  if (fields.github && !/^https?:\/\/.+/.test(fields.github)) errors.github = 'Enter a valid URL';
  if (fields.linkedin && !/^https?:\/\/.+/.test(fields.linkedin)) errors.linkedin = 'Enter a valid URL';
  if (fields.portfolio && !/^https?:\/\/.+/.test(fields.portfolio)) errors.portfolio = 'Enter a valid URL';

  return errors;
}

function Field({ label, error, children, required }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-xs text-red-500 dark:text-red-400 flex items-center gap-1">
          <span>⚠</span> {error}
        </p>
      )}
    </div>
  );
}

export default function AddCandidate() {
  const navigate = useNavigate();
  const { addCandidate } = useCandidates();
  const [fields, setFields] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const set = (key, val) => {
    setFields(f => ({ ...f, [key]: val }));
    if (errors[key]) setErrors(e => ({ ...e, [key]: undefined }));
  };

  const toggleSkill = (skill) => {
    set('skills', fields.skills.includes(skill)
      ? fields.skills.filter(s => s !== skill)
      : [...fields.skills, skill]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(fields);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    addCandidate({ ...fields, graduationYear: Number(fields.graduationYear) });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center page-enter">
        <div className="text-6xl mb-6 animate-bounce">🎉</div>
        <h2 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-3">Candidate Added!</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8">
          <strong className="text-gray-900 dark:text-white">{fields.name}</strong> has been added to the dashboard.
        </p>
        <div className="flex gap-3 justify-center">
          <button onClick={() => { setFields(INITIAL); setSubmitted(false); }} className="btn-secondary">
            Add Another
          </button>
          <button onClick={() => navigate('/')} className="btn-primary">
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const statuses = STATUSES.filter(s => s !== 'All');
  const years = Array.from({ length: 11 }, (_, i) => 2020 + i);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 page-enter">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm font-medium mb-6 transition-colors group">
        <span className="group-hover:-translate-x-1 transition-transform">←</span> Back
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-gray-900 dark:text-white">Add Candidate</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Fill in the form to add a new applicant</p>
      </div>

      {Object.keys(errors).length > 0 && (
        <div className="card border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 p-4 mb-6 text-sm text-red-700 dark:text-red-300">
          ⚠ Please fix {Object.keys(errors).length} error{Object.keys(errors).length > 1 ? 's' : ''} before submitting.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Personal Info */}
        <div className="card p-6">
          <h2 className="font-display font-semibold text-gray-900 dark:text-white mb-5">Personal Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label="Full Name" error={errors.name} required>
              <input className="input-field" value={fields.name} onChange={e => set('name', e.target.value)} placeholder="Arjun Sharma" />
            </Field>
            <Field label="Email Address" error={errors.email} required>
              <input className="input-field" type="email" value={fields.email} onChange={e => set('email', e.target.value)} placeholder="arjun@example.com" />
            </Field>
            <Field label="Phone Number" error={errors.phone} required>
              <input className="input-field" value={fields.phone} onChange={e => set('phone', e.target.value)} placeholder="+91 98765 43210" />
            </Field>
            <Field label="Location" error={errors.location}>
              <input className="input-field" value={fields.location} onChange={e => set('location', e.target.value)} placeholder="Gujarat, India" />
            </Field>
          </div>
          <div className="mt-5">
            <Field label="Short Bio" error={errors.bio}>
              <textarea className="input-field resize-none" rows={3} value={fields.bio} onChange={e => set('bio', e.target.value)} placeholder="Tell us about this candidate..." />
            </Field>
          </div>
        </div>

        {/* Education */}
        <div className="card p-6">
          <h2 className="font-display font-semibold text-gray-900 dark:text-white mb-5">Education</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label="College / University" error={errors.college} required>
              <input className="input-field" value={fields.college} onChange={e => set('college', e.target.value)} placeholder="IIT Bombay" />
            </Field>
            <Field label="Degree" error={errors.degree} required>
              <input className="input-field" value={fields.degree} onChange={e => set('degree', e.target.value)} placeholder="B.Tech Computer Science" />
            </Field>
            <Field label="Graduation Year" error={errors.graduationYear} required>
              <select className="input-field" value={fields.graduationYear} onChange={e => set('graduationYear', e.target.value)}>
                <option value="">Select year</option>
                {years.map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </Field>
            <Field label="GPA / Percentage" error={errors.gpa}>
              <input className="input-field" value={fields.gpa} onChange={e => set('gpa', e.target.value)} placeholder="8.5/10" />
            </Field>
            <Field label="Prior Experience" error={errors.experience}>
              <input className="input-field" value={fields.experience} onChange={e => set('experience', e.target.value)} placeholder="2 internships" />
            </Field>
          </div>
        </div>

        {/* Application */}
        <div className="card p-6">
          <h2 className="font-display font-semibold text-gray-900 dark:text-white mb-5">Application Status</h2>
          <div className="flex flex-wrap gap-2">
            {statuses.map(s => (
              <button
                key={s}
                type="button"
                onClick={() => set('status', s)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  fields.status === s
                    ? 'bg-primary-600 text-white shadow-primary'
                    : 'border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="card p-6">
          <h2 className="font-display font-semibold text-gray-900 dark:text-white mb-1">Skills <span className="text-red-500">*</span></h2>
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-4">Select all that apply — {fields.skills.length} selected</p>
          {errors.skills && <p className="mb-3 text-xs text-red-500">⚠ {errors.skills}</p>}
          <div className="flex flex-wrap gap-2">
            {SKILLS_LIST.map(skill => (
              <button
                key={skill}
                type="button"
                onClick={() => toggleSkill(skill)}
                className={`px-3 py-1.5 rounded-lg text-sm font-mono transition-all ${
                  fields.skills.includes(skill)
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {fields.skills.includes(skill) ? '✓ ' : ''}{skill}
              </button>
            ))}
          </div>
        </div>

        {/* Links */}
        <div className="card p-6">
          <h2 className="font-display font-semibold text-gray-900 dark:text-white mb-5">Links (Optional)</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <Field label="GitHub" error={errors.github}>
              <input className="input-field" value={fields.github} onChange={e => set('github', e.target.value)} placeholder="https://github.com/..." />
            </Field>
            <Field label="LinkedIn" error={errors.linkedin}>
              <input className="input-field" value={fields.linkedin} onChange={e => set('linkedin', e.target.value)} placeholder="https://linkedin.com/in/..." />
            </Field>
            <Field label="Portfolio" error={errors.portfolio}>
              <input className="input-field" value={fields.portfolio} onChange={e => set('portfolio', e.target.value)} placeholder="https://..." />
            </Field>
          </div>
        </div>

        {/* Submit */}
        <div className="flex gap-3 pb-8">
          <button type="button" onClick={() => navigate('/')} className="btn-secondary flex-1 sm:flex-none sm:px-8">
            Cancel
          </button>
          <button type="submit" className="btn-primary flex-1 sm:flex-none sm:px-8">
            Add Candidate →
          </button>
        </div>
      </form>
    </div>
  );
}
