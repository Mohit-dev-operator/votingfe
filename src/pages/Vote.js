import React, {useEffect, useState} from 'react';
import axios from 'axios';

export default function Vote(){
  const [candidates,setCandidates] = useState([]);
  const [selected,setSelected] = useState(null);
  const [loading,setLoading] = useState(false);

  useEffect(()=>{
    // Demo candidates - in real app fetch from backend
    setCandidates([
      {id:'c1',name:'Asha Kumar', party:'Blue', info:'Experienced leader'},
      {id:'c2',name:'Rohit Verma', party:'Green', info:'Youth representative'},
      {id:'c3',name:'Sana Patel', party:'Orange', info:'Community worker'}
    ]);
  },[]);

  const cast = async () => {
    if(!selected){ alert('Select candidate'); return; }
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/vote/cast', { candidate: selected }, {
        headers: { Authorization: token }
      });
      alert('Vote cast successfully — thank you!');
    } catch(err){
      alert(err.response?.data?.message || 'Vote failed');
    } finally { setLoading(false); }
  };

  return (
    <div>
      <h3 className="mb-4">Choose your candidate</h3>
      <div className="row g-3">
        {candidates.map(c=>(
          <div className="col-md-4" key={c.id}>
            <div className="candidate p-3">
              <div className="d-flex align-items-center">
                <div className="me-3 rounded-circle bg-primary text-white centered" style={{width:64,height:64}}>
                  <i className="bi bi-person-circle" style={{fontSize:28}}></i>
                </div>
                <div>
                  <h5 className="mb-0">{c.name}</h5>
                  <small className="text-muted">{c.party}</small>
                </div>
              </div>
              <p className="mt-3 mb-2 text-muted">{c.info}</p>
              <div className="d-flex justify-content-between align-items-center">
                <div className="form-check">
                  <input className="form-check-input" type="radio" name="candidate" id={c.id} value={c.id} onChange={()=>setSelected(c.id)} />
                  <label className="form-check-label" htmlFor={c.id}>Select</label>
                </div>
                <button className="btn btn-sm btn-outline-primary" onClick={()=>setSelected(c.id)}>Preview</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 d-flex gap-2">
        <button className="btn btn-lg btn-primary custom" onClick={cast} disabled={loading}>{loading?'Casting...':'Cast Vote'}</button>
        <button className="btn btn-lg btn-outline-secondary" onClick={()=>{setSelected(null);}}>Clear</button>
      </div>
    </div>
  );
}