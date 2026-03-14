import { useState } from 'react';
import { Mail, Lock, User, Target, Briefcase, FileText, Mic, Map, CheckCircle, Sparkles } from 'lucide-react';
import { Button, FormGroup } from './UI';

export function AuthPanel({ mode, form, onFormChange, onSubmit, loading, onModeSwitch, validationError }) {
  const [validationErrors, setValidationErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = {};
    
    if (mode === 'signup') {
      if (!form.name || form.name.length < 2) errors.name = "Name must be at least 2 characters";
      if (!form.email || !form.email.includes('@')) errors.email = "Please enter a valid email";
      if (!form.password || form.password.length < 8) errors.password = "Password must be at least 8 characters";
      if (!form.career_goal || form.career_goal.length < 3) errors.career_goal = "Career goal must be at least 3 characters";
      if (!form.experience_level) errors.experience_level = "Please select an experience level";
    } else {
      if (!form.email || !form.email.includes('@')) errors.email = "Please enter a valid email";
      if (!form.password || form.password.length < 8) errors.password = "Password must be at least 8 characters";
    }
    
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }
    
    setValidationErrors({});
    onSubmit(e);
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <Sparkles size={32} style={{ color: 'var(--primary-light)' }} />
            <div>
              <h1 style={{ margin: 0, fontSize: '1.8rem' }}>VidyaMitra</h1>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--gray-500)' }}>Career Intelligence Platform</p>
            </div>
          </div>
          <h2 style={{ marginTop: '20px' }}>{mode === 'signup' ? 'Create Your Account' : 'Welcome Back'}</h2>
          <p>
            {mode === 'signup' 
              ? 'Start your journey to career growth with AI-powered insights'
              : 'Access your personalized career dashboard'
            }
          </p>
        </div>

        {mode === 'signup' && (
          <>
            <FormGroup label="Full Name" error={validationErrors.name} required>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <User size={18} style={{ color: 'var(--gray-400)', marginTop: '2px' }} />
                <input
                  type="text"
                  className="input"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => onFormChange('name', e.target.value)}
                  required
                  style={{ paddingLeft: '40px', backgroundImage: 'none' }}
                />
              </div>
            </FormGroup>

            <FormGroup label="Career Goal" error={validationErrors.career_goal} required>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Target size={18} style={{ color: 'var(--gray-400)', marginTop: '2px' }} />
                <input
                  type="text"
                  className="input"
                  placeholder="e.g., Data Scientist, Product Manager"
                  value={form.career_goal}
                  onChange={(e) => onFormChange('career_goal', e.target.value)}
                  required
                  style={{ paddingLeft: '40px' }}
                />
              </div>
            </FormGroup>

            <FormGroup label="Experience Level" error={validationErrors.experience_level} required>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Briefcase size={18} style={{ color: 'var(--gray-400)', marginTop: '2px' }} />
                <select
                  className="input"
                  value={form.experience_level}
                  onChange={(e) => onFormChange('experience_level', e.target.value)}
                  required
                  style={{ paddingLeft: '40px' }}
                >
                  <option value="">Select your level</option>
                  <option value="Final Year Student">Final Year Student</option>
                  <option value="Entry Level">Entry Level (0-2 years)</option>
                  <option value="Mid Level">Mid Level (2-5 years)</option>
                  <option value="Senior Level">Senior Level (5+ years)</option>
                </select>
              </div>
            </FormGroup>
          </>
        )}

        <FormGroup label="Email Address" error={validationErrors.email} required>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Mail size={18} style={{ color: 'var(--gray-400)', marginTop: '2px' }} />
            <input
              type="email"
              className="input"
              placeholder="your@email.com"
              value={form.email}
              onChange={(e) => onFormChange('email', e.target.value)}
              required
              style={{ paddingLeft: '40px' }}
            />
          </div>
        </FormGroup>

        <FormGroup label="Password" error={validationErrors.password} required>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Lock size={18} style={{ color: 'var(--gray-400)', marginTop: '2px' }} />
            <input
              type="password"
              className="input"
              placeholder="Minimum 8 characters"
              value={form.password}
              onChange={(e) => onFormChange('password', e.target.value)}
              required
              style={{ paddingLeft: '40px' }}
            />
          </div>
        </FormGroup>

        <Button 
          variant="primary" 
          type="submit" 
          loading={loading}
          style={{ width: '100%', marginTop: '24px' }}
        >
          {mode === 'signup' ? 'Create Account' : 'Sign In'}
        </Button>

        <div className="auth-footer">
          <span>
            {mode === 'signup' 
              ? 'Already have an account?' 
              : "Don't have an account?"
            }
          </span>
          <button
            type="button"
            className="link-button"
            onClick={onModeSwitch}
          >
            {mode === 'signup' ? 'Sign In' : 'Create Account'}
          </button>
        </div>
      </form>

      <div className="auth-features">
        <h3>Why VidyaMitra?</h3>
        <ul className="feature-list">
          <li>
            <div className="feature-icon">
              <FileText size={20} />
            </div>
            <div>
              <strong>Resume Intelligence</strong>
              <p>AI-powered analysis reveals skill gaps and optimization opportunities</p>
            </div>
          </li>
          <li>
            <div className="feature-icon">
              <Mic size={20} />
            </div>
            <div>
              <strong>Mock Interviews</strong>
              <p>Practice with AI-generated questions tailored to your target role</p>
            </div>
          </li>
          <li>
            <div className="feature-icon">
              <Map size={20} />
            </div>
            <div>
              <strong>Career Roadmap</strong>
              <p>Get personalized milestones and learning paths for growth</p>
            </div>
          </li>
          <li>
            <div className="feature-icon">
              <CheckCircle size={20} />
            </div>
            <div>
              <strong>Action Plans</strong>
              <p>Turn analysis into concrete next steps and priorities</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}
