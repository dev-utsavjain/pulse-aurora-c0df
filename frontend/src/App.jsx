import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '@pages/home';
import Login from '@pages/login';
import SignUp from '@pages/signUp';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
    </Routes>
  );
}