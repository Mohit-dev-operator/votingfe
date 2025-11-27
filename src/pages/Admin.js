import React from 'react';

export default function Admin(){
  return (
    <div>
      <h3>Admin Dashboard (Demo)</h3>
      <div className="row g-3 mt-3">
        <div className="col-md-4">
          <div className="form-card p-3">
            <h6>Manage Elections</h6>
            <p className="small text-muted">Create, start or stop elections.</p>
            <button className="btn btn-sm btn-primary">Create Election</button>
          </div>
        </div>
        <div className="col-md-4">
          <div className="form-card p-3">
            <h6>Voter List</h6>
            <p className="small text-muted">Upload voter list or approve registrations.</p>
            <button className="btn btn-sm btn-outline-primary">Upload CSV</button>
          </div>
        </div>
        <div class_name="col-md-4">
          <div className="form-card p-3">
            <h6>Audit Logs</h6>
            <p className="small text-muted">View activity logs.</p>
            <button className="btn btn-sm btn-outline-secondary">View Logs</button>
          </div>
        </div>
      </div>
    </div>
  );
}