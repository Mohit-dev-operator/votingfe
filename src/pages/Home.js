import React from 'react';
import { Link } from 'react-router-dom';

export default function Home(){
  return (
    <div className="hero">
      <div className="hero-card fade-in">
        <h2 className="h3">Modern Online Voting</h2>
        <p className="text-muted">Secure · Transparent · Fast</p>
        <ul>
          <li>Register & Login</li>
          <li>Cast vote with strong audit logs</li>
          <li>Admin dashboard for election control</li>
        </ul>
        <div className="mt-3">
          <Link to="/register" className="btn btn-primary custom me-2">Get Started</Link>
          <Link to="/vote" className="btn btn-outline-primary">Vote Now</Link>
        </div>
      </div>
      <div className="hero-visual fade-in">
        <div className="card-3d">
          <div style={{textAlign:'center'}}>
            <div style={{fontSize:26, fontWeight:700}}>Vote3D</div>
            <div style={{fontSize:12, opacity:0.9}}>Secure · Auditable</div>
          </div>
        </div>
      </div>
    </div>
  );
}