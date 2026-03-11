import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Register from './components/Register';
import Verify from './components/Verify';
import Login from './components/Login';
import Home from './components/Home';
import Bookings from './components/Bookings';

function App() {
  const logout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <Router>
      <div className="App">
        {/* Navigation Bar */}
        <nav style={{ padding: '15px', backgroundColor: '#282c34', color: 'white', display: 'flex', gap: '20px' }}>
          <Link style={{ color: 'white', textDecoration: 'none' }} to="/">Home</Link>
          <Link style={{ color: 'white', textDecoration: 'none' }} to="/register">Register</Link>
          <Link style={{ color: 'white', textDecoration: 'none' }} to="/login">Login</Link>
          <Link style={{ color: 'white', textDecoration: 'none' }} to="/my-bookings">My Bookings</Link>
          <button onClick={logout} style={{ marginLeft: 'auto', cursor: 'pointer' }}>Logout</button>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/login" element={<Login />} />
          <Route path="/my-bookings" element={<Bookings />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;