import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Mail, Lock, User, Eye, EyeOff, AlertCircle } from 'lucide-react';
import axios from "axios";

export default function Auth() {
  const navigate = useNavigate();

  const [tab, setTab] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regRole, setRegRole] = useState('student');

  // CAPTCHA
  const [captcha, setCaptcha] = useState('');
  const [generatedCaptcha, setGeneratedCaptcha] = useState('');

  const generateCaptcha = () => {
    const num = Math.floor(1000 + Math.random() * 9000);
    setGeneratedCaptcha(num.toString());
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  // LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    if (captcha !== generatedCaptcha) {
      setError("Invalid CAPTCHA ❌");
      generateCaptcha();
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post("http://localhost:8080/api/auth/login", {
        email: loginEmail,
        password: loginPassword
      });

      localStorage.setItem("user", JSON.stringify(res.data));

      navigate(
        res.data.role === "teacher"
          ? "/teacher/dashboard"
          : "/student/dashboard"
      );

    } catch {
      setError("Invalid credentials ❌");
    }

    setLoading(false);
  };

  // REGISTER
  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await axios.post("http://localhost:8080/api/auth/register", {
        name: regName,
        email: regEmail,
        password: regPassword,
        role: regRole
      });

      localStorage.setItem("user", JSON.stringify(res.data));

      // 🔥 TEMP SAFE NAVIGATION
      navigate("/");

    } catch {
      setError("Registration failed ❌");
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '11px 16px 11px 42px',
    border: '1.5px solid #e5e7eb',
    borderRadius: '10px',
    background: '#fafafa',
    marginBottom: '10px'
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ width: '420px', background: 'white', padding: '2rem', borderRadius: '16px' }}>

        <div style={{ textAlign: 'center' }}>
          <GraduationCap size={40} />
          <h2>AssignTrack</h2>
        </div>

        {error && <div style={{ color: 'red' }}>{error}</div>}

        {tab === 'login' ? (
          <form onSubmit={handleLogin}>
            <input placeholder="Email" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} style={inputStyle}/>
            <input type="password" placeholder="Password" value={loginPassword} onChange={e => setLoginPassword(e.target.value)} style={inputStyle}/>

            <div>{generatedCaptcha}</div>
            <input placeholder="Enter captcha" value={captcha} onChange={e => setCaptcha(e.target.value)} style={inputStyle}/>

            <button type="submit">Login</button>
          </form>
        ) : (
          <form onSubmit={handleRegister}>
            <input placeholder="Name" value={regName} onChange={e => setRegName(e.target.value)} style={inputStyle}/>
            <input placeholder="Email" value={regEmail} onChange={e => setRegEmail(e.target.value)} style={inputStyle}/>
            <input placeholder="Password" value={regPassword} onChange={e => setRegPassword(e.target.value)} style={inputStyle}/>

            <select value={regRole} onChange={e => setRegRole(e.target.value)}>
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
            </select>

            <button type="submit">Register</button>
          </form>
        )}

        <button onClick={() => setTab(tab === 'login' ? 'register' : 'login')}>
          Switch
        </button>

      </div>
    </div>
  );
}