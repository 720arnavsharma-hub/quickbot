import React from 'react';
import { useAppContext } from '../context/AppContext';

const KnowledgeBasePage = () => {
  const { knowledgeBase } = useAppContext();

  return (
    <div className="kb-page" style={{ padding: '32px', overflowY: 'auto', height: '100vh' }}>
      <div className="kb-page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '28px', margin: '0 0 8px 0' }}>Knowledge Base</h1>
          <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Manage the articles QuickBot uses to answer queries</p>
        </div>
        <button className="btn-add-article" style={{ background: 'var(--accent)', color: 'var(--bg-primary)', border: 'none', padding: '12px 24px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
          <span className="material-icons-round" style={{ fontSize: '20px' }}>add</span> Add Article
        </button>
      </div>

      <div className="kb-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
        {knowledgeBase.map(article => (
          <div key={article.id} className="kb-article-card" style={{ background: 'var(--bg-secondary)', padding: '24px', borderRadius: '16px', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
              <div style={{ fontSize: '12px', color: 'var(--accent)', textTransform: 'uppercase', fontWeight: 'bold', background: 'rgba(0, 168, 132, 0.1)', padding: '4px 8px', borderRadius: '4px' }}>
                {article.category}
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '4px' }}><span className="material-icons-round" style={{ fontSize: '18px' }}>edit</span></button>
                <button style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '4px' }}><span className="material-icons-round" style={{ fontSize: '18px' }}>delete</span></button>
              </div>
            </div>
            <h3 style={{ margin: '0 0 12px 0', fontSize: '18px', lineHeight: '1.4' }}>{article.title}</h3>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '20px', lineHeight: '1.6', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', flex: 1 }}>
              {article.content}
            </p>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)', borderTop: '1px solid var(--border)', paddingTop: '16px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              <span style={{ fontWeight: 'bold', color: 'white' }}>Keywords:</span>
              {article.keywords?.map(kw => (
                <span key={kw} style={{ background: 'var(--bg-tertiary)', padding: '2px 8px', borderRadius: '12px' }}>{kw}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KnowledgeBasePage;
