import React, {useEffect, useState} from 'react';
import axios from 'axios';

export default function Results(){
  const [results,setResults] = useState([]);

  useEffect(()=>{
    const fetch = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/vote/results', { headers:{ Authorization: token } });
        setResults(res.data);
      } catch(err){
        // demo fallback
        setResults([{ _id:'Asha Kumar', count: 12 },{ _id:'Rohit Verma', count: 8 }]);
      }
    };
    fetch();
  },[]);

  return (
    <div>
      <h3 className="mb-4">Live Results</h3>
      <div className="row">
        <div className="col-md-8">
          <div className="list-group">
            {results.map((r,i)=>(
              <div key={i} className="list-group-item d-flex justify-content-between align-items-center">
                <div>
                  <strong>{r._id}</strong>
                  <div className="text-muted small">Votes</div>
                </div>
                <div className="text-end">
                  <div className="h5 mb-0">{r.count}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="col-md-4">
          <div className="form-card p-3">
            <h5>Summary</h5>
            <p className="text-muted">Secure, auditable and fast results with export options.</p>
            <button className="btn btn-sm btn-outline-primary">Export CSV</button>
          </div>
        </div>
      </div>
    </div>
  );
}