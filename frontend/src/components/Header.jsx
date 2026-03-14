import { LogOut, User, Settings } from 'lucide-react';

export function Header({ user, onSignOut }) {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-brand">
          <div className="brand-logo">VM</div>
          <div>
            <h1 className="brand-title">VidyaMitra</h1>
            <p className="brand-subtitle">AI-Powered Career Growth</p>
          </div>
        </div>
        
        {user && (
          <div className="header-user">
            <div className="user-info">
              <div className="user-avatar">
                <User size={22} />
              </div>
              <div>
                <div className="user-name">{user.name}</div>
                <div className="user-goal">🎯 {user.career_goal}</div>
              </div>
            </div>
            <div className="header-actions">
              <button 
                className="btn-icon" 
                title="Settings"
                aria-label="Settings"
              >
                <Settings size={18} />
              </button>
              <button 
                className="btn-icon" 
                onClick={onSignOut}
                title="Sign out"
                aria-label="Sign out"
              >
                <LogOut size={18} />
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
