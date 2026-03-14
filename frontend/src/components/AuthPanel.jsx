import { useState } from 'react';
import { Mail, Lock, User, Target, Briefcase } from 'lucide-react';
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
          <h2>{mode === 'signup' ? 'Create Account' : 'Welcome Back'}</h2>
          <p>
            {mode === 'signup' 
              ? 'Start your journey to career growth'
              : 'Continue to your dashboard'
            }
          </p>
        </div>

        {mode === 'signup' && (
          <>
            <FormGroup label="Full Name" error={validationErrors.name}>
              <input
                type="text"
                className="input"
                placeholder="Your full name"
                value={form.name}
                onChange={(e) => onFormChange('name', e.target.value)}
                required
              />
            </FormGroup>

            <FormGroup label="Career Goal" error={validationErrors.career_goal}>
              <input
                type="text"
                className="input"
                placeholder="e.g., Data Scientist, Product Manager"
                value={form.career_goal}
                onChange={(e) => onFormChange('career_goal', e.target.value)}
                required
              />
            </FormGroup>

            <FormGroup label="Experience Level" error={validationErrors.experience_level}>
              <select
                className="input"
                value={form.experience_level}
                onChange={(e) => onFormChange('experience_level', e.target.value)}
                required
              >
                <option value="">Select your level</option>
                <option value="Final Year Student">Final Year Student</option>
                <option value="Entry Level">Entry Level (0-2 years)</option>
                <option value="Mid Level">Mid Level (2-5 years)</option>
                <option value="Senior Level">Senior Level (5+ years)</option>
              </select>
            </FormGroup>
          </>
        )}

        <FormGroup label="Email Address" error={validationErrors.email}>
          <input
            type="email"
            className="input"
            placeholder="your@email.com"
            value={form.email}
            onChange={(e) => onFormChange('email', e.target.value)}
            required
          />
        </FormGroup>

        <FormGroup label="Password" error={validationErrors.password}>
          <input
            type="password"
            className="input"
            placeholder="Minimum 8 characters"
            value={form.password}
            onChange={(e) => onFormChange('password', e.target.value)}
            required
          />
        </FormGroup>

        <Button 
          variant="primary" 
          type="submit" 
          loading={loading}
          className="w-full"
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
            <div className="feature-icon">Resume</div>
            <div>
              <strong>Resume Intelligence</strong>
              <p>AI-powered analysis reveals skill gaps and optimization opportunities</p>
            </div>
          </li>
          <li>
            <div className="feature-icon">Interview</div>
            <div>
              <strong>Mock Interviews</strong>
              <p>Practice with AI-generated questions tailored to your target role</p>
            </div>
          </li>
          <li>
            <div className="feature-icon">Roadmap</div>
            <div>
              <strong>Career Roadmap</strong>
              <p>Get personalized milestones and learning paths for growth</p>
            </div>
          </li>
          <li>
            <div className="feature-icon">Goals</div>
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
