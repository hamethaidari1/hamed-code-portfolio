import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      <Navbar />
      <main className="max-w-[1200px] mx-auto px-6 pt-[120px] pb-[60px]">
        <h1 className="text-4xl font-bold mb-4">Command Center</h1>
        <p className="text-white/60 mb-8">Welcome back, {user?.username}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-6">
            <p className="text-purple-400 font-medium mb-2">Email</p>
            <p className="text-lg">{user?.email}</p>
          </div>
          
          <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-6">
            <p className="text-purple-400 font-medium mb-2">Role</p>
            <p className="text-lg uppercase tracking-wider">{user?.role}</p>
          </div>
          
          <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-6">
            <p className="text-purple-400 font-medium mb-2">Status</p>
            <p className="text-green-500 text-lg font-medium">Active</p>
          </div>
        </div>

        <button 
          onClick={handleLogout}
          className="mt-10 px-6 py-3 bg-red-500/10 border border-red-500/30 text-red-500 rounded-lg hover:bg-red-500/20 transition-colors font-medium"
        >
          Logout
        </button>
      </main>
    </div>
  );
};

export default Dashboard;
