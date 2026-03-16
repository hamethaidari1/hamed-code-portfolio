import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, AlertCircle, ShieldCheck } from 'lucide-react';
import { authAPI } from '../services/api';

const LeftPanel = () => (
  <div 
    className="hidden lg:flex w-[60%] flex-col justify-between p-12 relative overflow-hidden" 
    style={{ background: 'linear-gradient(135deg, #0a0f1e 0%, #0d1f3c 50%, #0a0f1e 100%)' }}
  >
    {/* Floating code snippets */}
    <div className="absolute inset-0 pointer-events-none opacity-20 font-mono text-sm text-[#00f5ff]">
      <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute top-[20%] left-[10%]">
        const auth = () =&gt; {'{'} ... {'}'}
      </motion.div>
      <motion.div animate={{ y: [0, 30, 0] }} transition={{ duration: 7, repeat: Infinity }} className="absolute top-[40%] right-[20%]">
        SELECT * FROM users;
      </motion.div>
      <motion.div animate={{ y: [0, -25, 0] }} transition={{ duration: 6, repeat: Infinity }} className="absolute bottom-[30%] left-[15%]">
        import React from 'react'
      </motion.div>
      <motion.div animate={{ y: [0, 20, 0] }} transition={{ duration: 8, repeat: Infinity }} className="absolute bottom-[20%] right-[10%]">
        ssh -i key.pem user@server
      </motion.div>
    </div>

    {/* Logo */}
    <div className="relative z-10 flex items-center gap-2" style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '28px', fontWeight: 700, letterSpacing: '2px', textShadow: '0 0 15px rgba(0, 245, 255, 0.6)' }}>
      <span className="text-[#00f5ff]">HAMED.</span>
      <span className="text-white">CODE</span>
    </div>

    {/* Center Quote */}
    <div className="relative z-10 flex-1 flex items-center justify-center">
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight text-center">
        Secure. <br />
        Fast. <br />
        Professional.
      </h2>
    </div>

    {/* Stats */}
    <div className="relative z-10 flex justify-between text-white/70 text-sm font-medium">
      <div className="flex items-center gap-2"><span className="text-xl">🔐</span> Secure Authentication</div>
      <div className="flex items-center gap-2"><span className="text-xl">⚡</span> Lightning Fast</div>
      <div className="flex items-center gap-2"><span className="text-xl">🌍</span> Global Access</div>
    </div>
  </div>
);

const Register = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  
  const navigate = useNavigate();

  useEffect(() => {
    // Simple password strength calculator
    let strength = 0;
    if (password.length > 0) strength += 25;
    if (password.length >= 8) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password) || /[^A-Za-z0-9]/.test(password)) strength += 25;
    setPasswordStrength(strength);
  }, [password]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!agreeTerms) {
      setError('You must agree to the Terms & Privacy Policy');
      return;
    }

    setLoading(true);

    try {
      const data = await authAPI.register({ username, email, password });
      
      if (data.error || data.errors) {
        setError(data.error || data.errors[0].msg);
      } else {
        setSuccess(true);
        setTimeout(() => navigate('/login'), 2000);
      }
    } catch (err) {
      setError('Database link failed. Try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = (provider: string) => {
    window.location.href = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/${provider.toLowerCase()}`;
  };

  const getStrengthColor = () => {
    if (passwordStrength === 0) return 'bg-transparent';
    if (passwordStrength <= 25) return 'bg-red-500';
    if (passwordStrength <= 50) return 'bg-yellow-500';
    if (passwordStrength <= 75) return 'bg-blue-500';
    return 'bg-green-500';
  };

  return (
    <div className="min-h-screen flex bg-[#0a0f1e] text-white">
      <LeftPanel />

      {/* Right Side - Form */}
      <div className="w-full lg:w-[40%] flex flex-col items-center justify-center p-6 sm:p-12 relative overflow-y-auto">
        {/* Mobile Logo */}
        <div className="absolute top-8 left-8 lg:hidden flex items-center gap-2" style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '20px', fontWeight: 700, letterSpacing: '2px' }}>
          <span className="text-[#00f5ff]">HAMED.</span>
          <span className="text-white">CODE</span>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-[440px] p-[48px] bg-[#0a0f1d] border border-white/10 rounded-2xl shadow-2xl my-auto"
        >
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Create Account</h1>
            <p className="text-white/60 text-sm">Join HAMED.CODE platform</p>
          </div>

          {success ? (
            <div className="text-center py-8 space-y-4 animate-fadeIn">
              <div className="w-16 h-16 bg-green-500/10 border border-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck size={32} className="text-green-500" />
              </div>
              <h2 className="text-xl font-bold text-green-400">Account Created</h2>
              <p className="text-white/60 text-sm">Redirecting to login...</p>
            </div>
          ) : (
            <>
              {/* Social Buttons */}
              <div className="space-y-3 mb-6">
                <button
                  onClick={() => handleSocialLogin('Google')}
                  className="w-full h-[48px] bg-white text-[#333] border border-[#ddd] rounded-lg flex items-center justify-center gap-3 text-[15px] font-medium hover:bg-[#f5f5f5] hover:shadow-md transition-all"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  Sign up with Google
                </button>
                <button
                  onClick={() => handleSocialLogin('GitHub')}
                  className="w-full h-[48px] bg-[#24292e] text-white border-none rounded-lg flex items-center justify-center gap-3 text-[15px] font-medium hover:bg-[#2f363d] transition-all"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  Sign up with GitHub
                </button>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <div className="h-px bg-white/10 flex-1"></div>
                <span className="text-white/40 text-sm">or</span>
                <div className="h-px bg-white/10 flex-1"></div>
              </div>

              {error && (
                <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-3 animate-shake">
                  <AlertCircle size={18} className="text-red-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-red-400 leading-relaxed">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-white/80 block">Full Name</label>
                  <div className="relative">
                    <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                    <input
                      type="text"
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="John Doe"
                      className="w-full h-[48px] bg-transparent border-[1.5px] border-[#2a3040] rounded-lg pl-12 pr-4 text-[15px] focus:border-[#00f5ff] focus:shadow-[0_0_0_3px_rgba(0,245,255,0.1)] focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-white/80 block">Email</label>
                  <div className="relative">
                    <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full h-[48px] bg-transparent border-[1.5px] border-[#2a3040] rounded-lg pl-12 pr-4 text-[15px] focus:border-[#00f5ff] focus:shadow-[0_0_0_3px_rgba(0,245,255,0.1)] focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-white/80 block">Password</label>
                  <div className="relative">
                    <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full h-[48px] bg-transparent border-[1.5px] border-[#2a3040] rounded-lg pl-12 pr-4 text-[15px] focus:border-[#00f5ff] focus:shadow-[0_0_0_3px_rgba(0,245,255,0.1)] focus:outline-none transition-all"
                    />
                  </div>
                  {/* Password Strength Bar */}
                  <div className="h-1.5 w-full bg-white/10 rounded-full mt-2 overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-300 ${getStrengthColor()}`} 
                      style={{ width: `${passwordStrength}%` }}
                    ></div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-white/80 block">Confirm Password</label>
                  <div className="relative">
                    <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full h-[48px] bg-transparent border-[1.5px] border-[#2a3040] rounded-lg pl-12 pr-4 text-[15px] focus:border-[#00f5ff] focus:shadow-[0_0_0_3px_rgba(0,245,255,0.1)] focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 pb-2">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="w-4 h-4 rounded border-white/20 bg-transparent text-[#00f5ff] focus:ring-[#00f5ff] focus:ring-offset-0 focus:ring-1"
                  />
                  <label htmlFor="terms" className="text-sm text-white/60">
                    I agree to Terms & Privacy
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-[48px] bg-[#00f5ff] text-[#0a0f1e] font-bold rounded-lg hover:bg-[#00d4dd] transition-all disabled:opacity-50 text-[15px]"
                >
                  {loading ? 'Creating Account...' : 'Create Account'}
                </button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-white/60 text-sm">
                  Already have an account? {' '}
                  <Link to="/login" className="text-[#00f5ff] hover:underline font-semibold">Sign In</Link>
                </p>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
