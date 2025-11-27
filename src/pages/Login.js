import React, {useState} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();

  const handle = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { username, password });
      localStorage.setItem('token', res.data.token);
      alert('Welcome back!');
      nav('/vote');
    } catch(err){
      alert(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="form-card p-4">
          <h3>Login</h3>
          <p className="text-muted">Use your account to cast secure votes.</p>
          <input className="form-control mb-3" placeholder="Username" onChange={e=>setUsername(e.target.value)} />
          <input className="form-control mb-3" placeholder="Password" type="password" onChange={e=>setPassword(e.target.value)} />
          <div className="d-flex gap-2">
            <button className="btn btn-primary custom" onClick={handle}>Login</button>
            <button className="btn btn-outline-secondary" onClick={()=>{setUsername(''); setPassword('');}}>Reset</button>
          </div>
        </div>
      </div>
    </div>
  );
}