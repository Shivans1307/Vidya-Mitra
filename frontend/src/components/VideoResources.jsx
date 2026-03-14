import { useState, useEffect } from 'react';
import { Play, BookOpen, Youtube, ExternalLink, Search } from 'lucide-react';
import { Card, Button, FormGroup } from './UI';

export function VideoResources({ token, careerGoal }) {
  const [resources, setResources] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('channels');

  useEffect(() => {
    if (!token) return;
    fetchResources();
  }, [token, careerGoal]);

  const fetchResources = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:8001/api/learning/resources', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      setResources(data);
    } catch (error) {
      console.error('Failed to fetch learning resources:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim() || !token) return;

    try {
      setLoading(true);
      const response = await fetch('http://localhost:8001/api/learning/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ query: searchQuery, category: 'general' })
      });
      const data = await response.json();
      setSearchResults(data);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!resources && !loading) {
    return null;
  }

  return (
    <div className="video-resources">
      <Card title="Learning Resources" subtitle="YouTube & Video Tutorials" icon={Youtube}>
        <p className="card-description">
          Curated YouTube channels and learning paths for {careerGoal}
        </p>

        {/* Search Section */}
        <div style={{ marginBottom: '24px' }}>
          <form onSubmit={handleSearch} className="form-stack">
            <FormGroup label="Search for tutorials">
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  type="text"
                  placeholder="e.g., 'Python tutorials', 'SQL basics'..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ flex: 1 }}
                />
                <Button type="submit" loading={loading} style={{ width: 'auto' }}>
                  <Search size={18} />
                  Search
                </Button>
              </div>
            </FormGroup>
          </form>

          {searchResults && (
            <div className="search-result-card">
              <div style={{ display: 'flex', gap: '12px', alignItems: 'start' }}>
                <Youtube size={24} style={{ color: '#ef4444', marginTop: '4px' }} />
                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: '0 0 8px 0', fontSize: '1.1rem' }}>
                    {searchResults.query}
                  </h4>
                  <p style={{ margin: '0 0 12px 0', fontSize: '0.9rem', color: '#666' }}>
                    {searchResults.description}
                  </p>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {searchResults.suggested_filters.map((filter) => (
                      <span key={filter} className="badge">
                        {filter}
                      </span>
                    ))}
                  </div>
                  <a
                    href={searchResults.youtube_search_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{ marginTop: '12px', display: 'inline-flex', gap: '8px' }}
                  >
                    <ExternalLink size={16} />
                    View on YouTube
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="tabs">
          <div className="tabs-header-simple">
            <button
              className={`tab-simple ${activeTab === 'channels' ? 'active' : ''}`}
              onClick={() => setActiveTab('channels')}
            >
              <BookOpen size={18} />
              Channels
            </button>
            <button
              className={`tab-simple ${activeTab === 'paths' ? 'active' : ''}`}
              onClick={() => setActiveTab('paths')}
            >
              <Play size={18} />
              Learning Paths
            </button>
            <button
              className={`tab-simple ${activeTab === 'general' ? 'active' : ''}`}
              onClick={() => setActiveTab('general')}
            >
              <Youtube size={18} />
              General Resources
            </button>
          </div>

          {/* Channels Tab */}
          {activeTab === 'channels' && resources?.channels && (
            <div className="tab-content-simple">
              <div className="channels-grid">
                {resources.channels.map((channel, idx) => (
                  <div key={idx} className="channel-card">
                    <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
                      <div className="channel-icon">
                        <Youtube size={24} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <h4 style={{ margin: '0 0 4px 0' }}>{channel.name}</h4>
                        <p style={{ margin: 0, fontSize: '0.85rem', color: '#666' }}>
                          {channel.description}
                        </p>
                      </div>
                    </div>
                    {channel.videos && (
                      <div className="video-list">
                        {channel.videos.slice(0, 3).map((video, vidIdx) => (
                          <div key={vidIdx} style={{ paddingBottom: '8px', color: '#666', fontSize: '0.85rem' }}>
                            ▶ {video}
                          </div>
                        ))}
                      </div>
                    )}
                    <a
                      href={channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                      style={{ marginTop: '12px', width: '100%', justifyContent: 'center' }}
                    >
                      <ExternalLink size={16} />
                      Subscribe
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Learning Paths Tab */}
          {activeTab === 'paths' && resources?.learning_paths && (
            <div className="tab-content-simple">
              <div className="paths-grid">
                {resources.learning_paths.map((path, idx) => (
                  <div key={idx} className="path-card">
                    <div style={{ display: 'flex', gap: '12px' }}>
                      <div className="path-icon">
                        <BookOpen size={20} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <h4 style={{ margin: '0 0 8px 0', fontSize: '1rem' }}>{path.title}</h4>
                        <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                          <span className="badge-small">{path.provider}</span>
                          <span className="badge-small">{path.duration}</span>
                        </div>
                        <a
                          href={path.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary"
                          style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}
                        >
                          <Play size={16} />
                          Watch Now
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* General Resources Tab */}
          {activeTab === 'general' && resources?.general_resources && (
            <div className="tab-content-simple">
              <div className="paths-grid">
                {resources.general_resources.map((resource, idx) => (
                  <div key={idx} className="path-card">
                    <div style={{ display: 'flex', gap: '12px' }}>
                      <div className="path-icon">
                        <BookOpen size={20} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <h4 style={{ margin: '0 0 8px 0', fontSize: '1rem' }}>
                          {resource.title}
                        </h4>
                        <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                          <span className="badge-small">{resource.provider}</span>
                          <span className="badge-small">{resource.duration}</span>
                        </div>
                        <a
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary"
                          style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}
                        >
                          <Play size={16} />
                          Watch Now
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
