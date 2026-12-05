import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Presupuesto from './pages/Presupuesto';
import Materiales from './pages/Materiales';
import Contacto from './pages/Contacto';
import Admin from './pages/Admin';
import AdminLogin from './pages/AdminLogin';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/presupuesto" element={<Presupuesto />} />
        <Route path="/materiales" element={<Materiales />} />
        <Route path="/contacto" element={<Contacto />} />
      </Route>
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<Admin />} />
    </Routes>
  );
}

export default App;
