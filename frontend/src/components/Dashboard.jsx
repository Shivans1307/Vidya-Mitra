import { useEffect, useRef } from 'react';
import { 
  FileText, 
  Zap, 
  Mic, 
  Map, 
  TrendingUp,
  CheckCircle,
  AlertCircle,
  BookOpen,
  Clock,
  Award
} from 'lucide-react';
import { Card, MetricCard, EmptyState, Button, FormGroup } from './UI';
import { VideoResources } from './VideoResources';

function formatDate(value) {
  if (!value) return 'Not available';
  return new Date(value).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function Dashboard({
  user,
  token,
  resumeResult,
  resumePlan,
  interviewFeedback,
  careerPlan,
  interviewSession,
  interviewAnswers,
  recommendations,
  loading,
  onResumeUpload,
  onResumePlanGenerate,
  onInterviewStart,
  onInterviewSubmit,
  onRoadmapGenerate,
  resumePlanForm,
  onResumePlanFormChange,
  interviewForm,
  onInterviewFormChange,
  roadmapForm,
  onRoadmapFormChange,
  onAnswerChange,
  resumeFile,
  onResumeFileChange,
  activeSection,
  setActiveSection,
}) {
  const resultsRef = useRef(null);

  // Auto-scroll to results section when activeSection changes
  useEffect(() => {
    if (!activeSection) return;
    
    // Map activeSection values to their corresponding element IDs
    const sectionMap = {
      'resume-results': 'resume-results-card',
      'interview-results': 'interview-results-card',
      'interview-questions': 'interview-questions-section',
      'roadmap-results': 'roadmap-results-card',
      'plan-results': 'plan-results-card',
    };
    
    const elementId = sectionMap[activeSection];
    if (elementId) {
      setTimeout(() => {
        const element = document.getElementById(elementId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, [activeSection]);
  const metrics = [
    {
      label: 'Resume Score',
      value: resumeResult?.score || '-',
      detail: resumeResult ? `Updated ${formatDate(resumeResult.uploaded_at)}` : 'Upload a resume',
      icon: FileText,
    },
    {
      label: 'Interview Score',
      value: interviewFeedback?.overall_score || '-',
      detail: interviewFeedback ? interviewFeedback.confidence : 'Practice needed',
      icon: Mic,
    },
    {
      label: 'Recommendations',
      value: recommendations.length,
      detail: 'Active learning paths',
      icon: TrendingUp,
    },
  ];

  return (
    <div className="dashboard">
      {/* Overview Section */}
      <section className="section">
        <div className="section-header">
          <div>
            <h2>Your Career Dashboard</h2>
            <p>Monitor your progress and unlock new opportunities</p>
          </div>
        </div>
        
        <div className="metrics-grid">
          {metrics.map((m) => (
            <MetricCard key={m.label} {...m} />
          ))}
        </div>
      </section>

      {/* Action Cards Section */}
      <section className="section">
        <div className="section-header">
          <div>
            <h2>AI-Powered Tools</h2>
            <p>Enhance your professional profile and interview skills</p>
          </div>
        </div>

        <div className="cards-grid">
          {/* Resume Upload */}
          <Card title="Upload Resume" subtitle="Resume Analysis" icon={FileText}>
            <p className="card-description">
              Upload your resume for AI-powered analysis of skills, gaps, and improvements.
            </p>
            <form onSubmit={(e) => { onResumeUpload(e); setActiveSection('resume-results'); }} className="form-stack">
              <FormGroup label="Resume File">
                <input
                  type="file"
                  className="input"
                  onChange={onResumeFileChange}
                  accept=".pdf,.doc,.docx"
                  required
                />
              </FormGroup>
              <Button variant="primary" loading={loading} type="submit">
                {loading ? 'Analyzing...' : 'Analyze Resume'}
              </Button>
            </form>
          </Card>

          {/* Resume Plan */}
          <Card 
            title="Create Resume Plan" 
            subtitle="Optimization" 
            icon={Zap}
            className={!resumeResult ? 'disabled-card' : ''}
          >
            <p className="card-description">
              Generate actionable rewrite priorities based on your resume analysis.
            </p>
            <form onSubmit={(e) => { onResumePlanGenerate(e); setActiveSection('plan-results'); }} className="form-stack">
              <FormGroup label="Target Role">
                <input
                  type="text"
                  className="input"
                  value={resumePlanForm.target_role}
                  onChange={(e) => onResumePlanFormChange('target_role', e.target.value)}
                  placeholder={user?.career_goal}
                  disabled={!resumeResult}
                />
              </FormGroup>
              <Button 
                variant="primary" 
                loading={loading} 
                type="submit"
                disabled={!resumeResult}
              >
                {loading ? 'Planning...' : 'Generate Plan'}
              </Button>
              {!resumeResult && (
                <p className="text-muted">Upload a resume first to enable planning</p>
              )}
            </form>
          </Card>

          {/* Interview Practice */}
          <Card title="Practice Interview" subtitle="Mock Interview" icon={Mic}>
            <p className="card-description">
              Practice with AI-generated questions tailored to your target role.
            </p>
            <form onSubmit={(e) => { onInterviewStart(e); setActiveSection('interview-questions'); }} className="form-stack">
              <FormGroup label="Target Role">
                <input
                  type="text"
                  className="input"
                  value={interviewForm.role}
                  onChange={(e) => onInterviewFormChange('role', e.target.value)}
                  placeholder="e.g., Data Scientist"
                />
              </FormGroup>
              <FormGroup label="Focus Area">
                <input
                  type="text"
                  className="input"
                  value={interviewForm.focus_area}
                  onChange={(e) => onInterviewFormChange('focus_area', e.target.value)}
                  placeholder="e.g., machine learning, system design"
                />
              </FormGroup>
              <Button variant="primary" loading={loading} type="submit">
                {loading ? 'Preparing...' : 'Start Interview'}
              </Button>
            </form>
          </Card>

          {/* Career Roadmap */}
          <Card title="Build Roadmap" subtitle="Career Planning" icon={Map}>
            <p className="card-description">
              Create a personalized path with milestones and skill priorities.
            </p>
            <form onSubmit={(e) => { onRoadmapGenerate(e); setActiveSection('roadmap-results'); }} className="form-stack">
              <FormGroup label="Target Role">
                <input
                  type="text"
                  className="input"
                  value={roadmapForm.target_role}
                  onChange={(e) => onRoadmapFormChange('target_role', e.target.value)}
                  placeholder={user?.career_goal}
                />
              </FormGroup>
              <FormGroup label="Timeline (months)">
                <input
                  type="number"
                  className="input"
                  min="1"
                  max="24"
                  value={roadmapForm.timeline_months}
                  onChange={(e) => onRoadmapFormChange('timeline_months', Number(e.target.value))}
                />
              </FormGroup>
              <Button variant="primary" loading={loading} type="submit">
                {loading ? 'Generating...' : 'Create Roadmap'}
              </Button>
            </form>
          </Card>
        </div>
      </section>

      {/* Results Section */}
      <section className="section" id="resume-results-section">
        <div className="section-header">
          <h2>Results & Analysis</h2>
        </div>

        <div className="results-grid">
          {/* Resume Analysis Results */}
          <Card title="Resume Analysis" subtitle="Insights" icon={FileText} id="resume-results-card">
            {resumeResult ? (
              <>
                <div className="score-badge">{resumeResult.score}%</div>
                <p className="card-description">{resumeResult.summary}</p>
                
                {resumeResult.extracted_skills?.length > 0 && (
                  <div>
                    <h4>Skills Detected</h4>
                    <div className="chips">
                      {resumeResult.extracted_skills.map((skill) => (
                        <span key={skill} className="chip">{skill}</span>
                      ))}
                    </div>
                  </div>
                )}

                {resumeResult.strengths?.length > 0 && (
                  <div>
                    <h4>Strengths</h4>
                    <ul className="list">
                      {resumeResult.strengths.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {resumeResult.skill_gaps?.length > 0 && (
                  <div>
                    <h4>Skill Gaps</h4>
                    <ul className="list">
                      {resumeResult.skill_gaps.map((gap) => (
                        <li key={gap.skill}>
                          <strong>{gap.skill}</strong>: {gap.recommendation}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            ) : (
              <EmptyState 
                icon={FileText}
                title="No Resume Yet"
                description="Upload your resume to get AI-powered analysis"
              />
            )}
          </Card>

          {/* Interview Feedback */}
          <Card title="Interview Feedback" subtitle="Coaching" icon={Mic} id="interview-results-card">
            {interviewFeedback ? (
              <>
                <div className="score-badge">{interviewFeedback.overall_score}%</div>
                <p className="card-description">{interviewFeedback.accuracy}</p>
                
                <div className="stats">
                  <div className="stat">
                    <span>Tone</span>
                    <strong>{interviewFeedback.tone}</strong>
                  </div>
                  <div className="stat">
                    <span>Confidence</span>
                    <strong>{interviewFeedback.confidence}</strong>
                  </div>
                </div>

                {interviewFeedback.improvement_areas?.length > 0 && (
                  <div>
                    <h4>Areas to Improve</h4>
                    <ul className="list">
                      {interviewFeedback.improvement_areas.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            ) : (
              <EmptyState 
                icon={Mic}
                title="No Feedback Yet"
                description="Complete a mock interview for personalized coaching"
              />
            )}
          </Card>

          {/* Career Roadmap */}
          <Card title="Career Roadmap" subtitle="Growth Plan" icon={Map} id="roadmap-results-card">
            {careerPlan ? (
              <>
                {careerPlan.priority_skills?.length > 0 && (
                  <div>
                    <h4>Priority Skills</h4>
                    <div className="chips">
                      {careerPlan.priority_skills.map((skill) => (
                        <span key={skill} className="chip">{skill}</span>
                      ))}
                    </div>
                  </div>
                )}

                {careerPlan.roadmap?.length > 0 && (
                  <div className="timeline">
                    {careerPlan.roadmap.map((phase, index) => (
                      <div key={phase.phase} className="timeline-item">
                        <div className="timeline-marker"></div>
                        <div style={{width: '100%'}}>
                          <h4>{phase.phase}</h4>
                          <p className="phase-objective">{phase.objective}</p>
                          {phase.actions?.length > 0 && (
                            <ul className="list">
                              {phase.actions.map((action) => (
                                <li key={action}>{action}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <EmptyState 
                icon={Map}
                title="No Roadmap Yet"
                description="Generate a roadmap to see your personalized career path"
              />
            )}
          </Card>

          {/* Resume Plan */}
          {resumePlan && (
            <Card title="Resume Optimization Plan" subtitle="Next Steps" icon={Zap} id="plan-results-card">
              <h4>{resumePlan.headline}</h4>
              <p className="card-description">{resumePlan.summary}</p>

              <div className="plan-sections">
                <div>
                  <h5>Quick Wins</h5>
                  <ul className="list">
                    {resumePlan.quick_wins?.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h5>Rewrite Focus</h5>
                  <ul className="list">
                    {resumePlan.rewrite_focus?.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h5>Proof Projects</h5>
                  <ul className="list">
                    {resumePlan.next_projects?.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {resumePlan.milestones?.length > 0 && (
                <div className="milestones">
                  <h5>Milestones</h5>
                  <div className="milestone-grid">
                    {resumePlan.milestones.map((milestone) => (
                      <div key={milestone.area} className="milestone">
                        <span className="priority-badge">{milestone.priority}</span>
                        <h5>{milestone.area}</h5>
                        <p className="text-muted">{milestone.current_signal}</p>
                        {milestone.action_items?.length > 0 && (
                          <ul className="list">
                            {milestone.action_items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          )}

          {/* Learning Recommendations - Compact Preview */}
          {recommendations.length > 0 && (
            <Card title="Recommended Learning" subtitle="Personalized" icon={TrendingUp} className="compact-card">
              <div className="recommendations-preview">
                {recommendations.slice(0, 2).map((item) => (
                  <div key={item.title} className="recommendation-compact">
                    <div className="recommendation-header">
                      <h5 style={{fontSize: '1rem', margin: '0'}}>{item.title}</h5>
                      <span className="badge" style={{fontSize: '0.75rem'}}>{item.level}</span>
                    </div>
                    <p className="text-muted" style={{margin: '4px 0 0 0', fontSize: '0.85rem'}}>{item.provider}</p>
                  </div>
                ))}
                {recommendations.length > 2 && (
                  <div className="recommendation-compact-more">
                    +{recommendations.length - 2} more
                  </div>
                )}
              </div>
              <Button 
                variant="secondary" 
                onClick={() => document.getElementById('learning-section').scrollIntoView({ behavior: 'smooth' })}
                style={{width: '100%', marginTop: 'var(--spacing-md)'}}
              >
                View All Learning Paths
              </Button>
            </Card>
          )}
        </div>
      </section>

      {/* Full Learning Recommendations Section */}
      {recommendations.length > 0 && (
        <section className="section learning-paths-section" id="learning-section">
          <div className="section-header">
            <div className="section-icon">
              <BookOpen size={32} />
            </div>
            <div>
              <h2>Your Learning Paths</h2>
              <p>Personalized courses and resources tailored to your career goals</p>
            </div>
          </div>
          
          <div className="learning-stats">
            <div className="stat-item">
              <span className="stat-number">{recommendations.length}</span>
              <span className="stat-label">Courses Recommended</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">
                {recommendations.reduce((sum, item) => {
                  const weeks = parseInt(item.duration) || 0;
                  return sum + weeks;
                }, 0)}
              </span>
              <span className="stat-label">Total Weeks</span>
            </div>
          </div>

          <div className="recommendations-list">
            {recommendations.map((item, index) => (
              <div key={item.title} className="recommendation professional">
                <div className="recommendation-index">
                  <span>{index + 1}</span>
                </div>
                
                <div className="recommendation-content">
                  <div className="recommendation-header">
                    <div className="recommendation-title">
                      <h5>{item.title}</h5>
                      <p className="provider-name">{item.provider}</p>
                    </div>
                    <span className={`badge badge-${item.level.toLowerCase()}`}>
                      {item.level}
                    </span>
                  </div>

                  <p className="recommendation-reason">{item.reason}</p>

                  <div className="recommendation-meta">
                    <div className="meta-item">
                      <Clock size={16} />
                      <span>{item.duration}</span>
                    </div>
                    <div className="meta-item">
                      <Award size={16} />
                      <span>Professional</span>
                    </div>
                  </div>
                </div>

                <div className="recommendation-action">
                  <button 
                    className="explore-btn" 
                    title="View course details"
                    onClick={() => {
                      // Try to open course URL if available
                      if (item.url || item.course_url || item.link) {
                        window.open(item.url || item.course_url || item.link, '_blank');
                      } else {
                        // Generate search URL for the course
                        const provider = item.provider.toLowerCase().replace(/\s+/g, '');
                        const courseTitle = encodeURIComponent(item.title);
                        let searchUrl = '#';
                        
                        if (provider.includes('coursera')) {
                          searchUrl = `https://www.coursera.org/search?query=${courseTitle}`;
                        } else if (provider.includes('udemy')) {
                          searchUrl = `https://www.udemy.com/search/?q=${courseTitle}`;
                        } else if (provider.includes('linkedin')) {
                          searchUrl = `https://www.linkedin.com/learning/search?keywords=${courseTitle}`;
                        } else if (provider.includes('openacademy')) {
                          searchUrl = `https://www.google.com/search?q=${courseTitle} openacademy`;
                        } else {
                          searchUrl = `https://www.google.com/search?q=${courseTitle}+${encodeURIComponent(item.provider)}`;
                        }
                        
                        window.open(searchUrl, '_blank');
                      }
                    }}
                  >
                    Go
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="learning-cta">
            <p><strong>Tip:</strong> Start with the "Beginner" level courses and progress to advanced ones for optimal learning.</p>
          </div>
        </section>
      )}

      {/* Interview Session */}
      {interviewSession && (
        <section className="section" id="interview-questions-section">
          <Card title="Interview Questions" subtitle="Current Session" icon={Mic}>
            <form onSubmit={onInterviewSubmit} className="interview-form">
              {interviewSession.questions?.map((question, index) => (
                <FormGroup key={question.id} label={`Question ${index + 1}`}>
                  <p className="question">{question.question}</p>
                  <textarea
                    className="input textarea"
                    rows="4"
                    placeholder="Type your answer here..."
                    value={interviewAnswers[index] || ''}
                    onChange={(e) => onAnswerChange(index, e.target.value)}
                  />
                </FormGroup>
              ))}
              <Button variant="primary" loading={loading} type="submit">
                {loading ? 'Evaluating...' : 'Submit Answers'}
              </Button>
            </form>
          </Card>
        </section>
      )}

      {/* YouTube Learning Resources */}
      <section className="section">
        <VideoResources token={token} careerGoal={user?.career_goal} />
      </section>
    </div>
  );
}
