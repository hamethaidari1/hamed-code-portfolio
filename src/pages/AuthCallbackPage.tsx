import { useEffect } from 'react'; 
import { useNavigate } from 'react-router-dom'; 
import { useAuth } from '../context/AuthContext'; 

const AuthCallbackPage = () => { 
  const navigate = useNavigate(); 
  const { login } = useAuth(); 
  
  useEffect(() => { 
    const params = new URLSearchParams( 
      window.location.search 
    ); 
    const token = params.get('token'); 
    const userString = params.get('user'); 
    const error = params.get('error'); 
    
    if (error) { 
      navigate('/login?error=' + error); 
      return; 
    } 
    
    if (token && userString) { 
      try {
        const userData = JSON.parse(decodeURIComponent(userString));
        login(token, userData); 
        navigate('/dashboard'); 
      } catch (err) {
        console.error('Failed to parse user data:', err);
        navigate('/login');
      }
    } else { 
      navigate('/login'); 
    } 
  }, [login, navigate]); 
  
  return ( 
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column',
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh', 
      background: '#0a0f1e', 
      color: '#8B5CF6', 
      fontSize: '18px',
      gap: '20px'
    }}> 
      <div className="w-12 h-12 border-4 border-[#8B5CF6]/20 border-t-[#8B5CF6] rounded-full animate-spin" />
      <span className="font-mono tracking-widest uppercase">🔐 Authenticating...</span> 
    </div> 
  ); 
}; 

export default AuthCallbackPage;
