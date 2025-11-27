import React, {useState} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();

  const handle = async () => {
    try {
      await axios.post('http://localhost:5000/api/auth/register', { username, password });
      alert('Registered! Please login.');
      nav('/login');
    } catch(err){
      alert(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="form-card p-4">
          <h3>Create account</h3>
          <input className="form-control mb-3" placeholder="Username" onChange={e=>setUsername(e.target.value)} />
          <input className="form-control mb-3" placeholder="Password" type="password" onChange={e=>setPassword(e.target.value)} />
          <button className="btn btn-success custom" onClick={handle}>Register</button>
        </div>
      </div>
    </div>
  );
}