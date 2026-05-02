import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <nav style={{ display: 'flex', gap: 16, padding: '12px 24px', background: '#1565c0', color: '#fff', alignItems: 'center' }}>
      <Link to="/" style={{ color: '#fff', fontWeight: 'bold', textDecoration: 'none' }}>🏋️ FitTracker</Link>
      <Link to="/workouts" style={{ color: '#fff', textDecoration: 'none' }}>Workouts</Link>
      <Link to="/meals" style={{ color: '#fff', textDecoration: 'none' }}>Meals</Link>
      <Link to="/bmi" style={{ color: '#fff', textDecoration: 'none' }}>BMI</Link>
      <span style={{ marginLeft: 'auto' }}>{user?.name}</span>
      <button onClick={handleLogout} style={{ background: 'transparent', color: '#fff', border: '1px solid #fff', cursor: 'pointer', padding: '4px 12px', borderRadius: 4 }}>Logout</button>
    </nav>
  );
}
