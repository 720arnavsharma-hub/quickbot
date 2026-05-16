import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { auth, googleProvider, signInWithPopup } from '../services/firebase';

const LoginPage = () => {
  const { setCurrentUser, navigateTo } = useAppContext();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      // Auto-assign admin role ONLY to the specific email
      const isAdmin = user.email === '918arnavsharma@gmail.com';
      const role = isAdmin ? 'agent' : 'user';
      
      setCurrentUser({ 
        id: user.uid, 
        role: role, 
        name: user.displayName || (isAdmin ? 'Admin' : 'Customer'),
        email: user.email,
        photoURL: user.photoURL
      });
      
      navigateTo(role === 'user' ? 'chat' : 'escalation');
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', background: 'var(--bg-primary)', color: 'white' }}>
      <div style={{ background: 'var(--bg-secondary)', padding: '40px', borderRadius: '16px', border: '1px solid var(--border)', textAlign: 'center', width: '350px' }}>
        <span className="material-icons-round" style={{ fontSize: '64px', color: 'var(--accent)', marginBottom: '16px' }}>account_circle</span>
        <h1 style={{ fontSize: '24px', margin: '0 0 8px 0' }}>QuickBot Portal</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>Sign in with Google to continue</p>

        {error && <div style={{ color: '#f06292', marginBottom: '16px', fontSize: '14px' }}>{error}</div>}

        {loading ? (
          <div style={{ padding: '20px', color: 'var(--accent)' }}>Authenticating...</div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button 
              onClick={handleGoogleLogin}
              style={{ background: 'white', border: 'none', color: '#333', padding: '12px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontWeight: '500' }}
            >
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" style={{ width: '18px' }} />
              Sign in with Google
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
