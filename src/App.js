import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Vote from './pages/Vote';
import Results from './pages/Results';
import Admin from './pages/Admin';

function App(){
  return (
    <Layout>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/register' element={<Register/>} />
        <Route path='/vote' element={<Vote/>} />
        <Route path='/results' element={<Results/>} />
        <Route path='/admin' element={<Admin/>} />
      </Routes>
    </Layout>
  );
}

export default App;