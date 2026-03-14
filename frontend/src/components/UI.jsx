import { AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react';

export function ErrorBanner({ message }) {
  if (!message) return null;
  return (
    <div className="banner banner-error">
      <AlertCircle size={20} strokeWidth={2.5} />
      <span>{message}</span>
    </div>
  );
}

export function SuccessBanner({ message }) {
  if (!message) return null;
  return (
    <div className="banner banner-success">
      <CheckCircle size={20} strokeWidth={2.5} />
      <span>{message}</span>
    </div>
  );
}

export function Card({ title, subtitle, icon: Icon, children, className = '', id }) {
  return (
    <div id={id} className={`card ${className}`.trim()}>
      <div className="card-header">
        {Icon && <Icon size={28} className="card-icon" />}
        <div>
          {subtitle && <div className="card-subtitle">{subtitle}</div>}
          <h3 className="card-title">{title}</h3>
        </div>
      </div>
      <div className="card-body">
        {children}
      </div>
    </div>
  );
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="empty-state">
      {Icon && <Icon size={56} className="empty-icon" strokeWidth={1.5} />}
      <h3 style={{ marginTop: '24px', marginBottom: '8px', fontSize: '1.25rem' }}>{title}</h3>
      <p style={{ color: 'var(--gray-600)', marginBottom: '20px', lineHeight: '1.6' }}>{description}</p>
      {action && <div style={{ marginTop: '20px' }}>{action}</div>}
    </div>
  );
}

export function MetricCard({ label, value, detail, icon: Icon }) {
  return (
    <div className="metric-card">
      {Icon && <Icon size={24} className="metric-icon" strokeWidth={2} />}
      <div style={{ flex: 1 }}>
        <span className="metric-label">{label}</span>
        <div className="metric-value">{value}</div>
        {detail && <span className="metric-detail">{detail}</span>}
      </div>
    </div>
  );
}

export function Button({ variant = 'primary', loading = false, children, ...props }) {
  return (
    <button 
      className={`btn btn-${variant}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? (
        <>
          <span className="spinner"></span>
          {children}
        </>
      ) : (
        children
      )}
    </button>
  );
}

export function FormGroup({ label, error, required = false, children, helpText }) {
  return (
    <div className="form-group">
      <label className="form-label">
        {label}
        {required && <span className="required">*</span>}
      </label>
      {children}
      {error && <span className="form-error">{error}</span>}
      {helpText && !error && <span className="text-muted" style={{ marginTop: '6px', display: 'block' }}>{helpText}</span>}
    </div>
  );
}

export function TabsContainer({ tabs, activeTab, onTabChange }) {
  return (
    <div className="tabs-container">
      <div className="tabs-header">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.icon && <tab.icon size={18} strokeWidth={2} />}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>
      <div className="tabs-content">
        {tabs.find(t => t.id === activeTab)?.content}
      </div>
    </div>
  );
}

export function ProgressBar({ value, label }) {
  const percentage = Math.min(Math.max(value, 0), 100);
  return (
    <div className="progress-bar">
      <div className="progress-header">
        <span className="progress-label">{label}</span>
        <span className="progress-value">{percentage}%</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  );
}
