import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Layout({children}){
  const loc = useLocation();
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-light">
        <div className="container">
          <Link className="navbar-brand" to="/">Vote3D</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav" aria-controls="nav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="nav">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item"><Link className={"nav-link "+(loc.pathname==='/'?'active':'')} to="/">Home</Link></li>
              <li className="nav-item"><Link className={"nav-link "+(loc.pathname==='/vote'?'active':'')} to="/vote">Vote</Link></li>
              <li className="nav-item"><Link className={"nav-link "+(loc.pathname==='/results'?'active':'')} to="/results">Results</Link></li>
              <li className="nav-item"><Link className={"nav-link "+(loc.pathname==='/admin'?'active':'')} to="/admin">Admin</Link></li>
            </ul>
          </div>
        </div>
      </nav>
      <main className="container mt-5">
        {children}
      </main>
    </div>
  );
}

export default Layout;