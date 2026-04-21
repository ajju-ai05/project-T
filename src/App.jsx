import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';

function App() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center bg-gradient-to-br from-primary-base to-primary-surface text-text-main relative overflow-hidden">
      
      {/* Absolute Dynamic Background Elements */}
      <div className="absolute top-0 -left-1/4 w-[800px] h-[800px] bg-accent rounded-full mix-blend-multiply filter blur-[150px] opacity-10 animate-pulse pointer-events-none"></div>
      <div className="absolute bottom-0 -right-1/4 w-[800px] h-[800px] bg-text-dim rounded-full mix-blend-multiply filter blur-[150px] opacity-10 animate-pulse pointer-events-none" style={{ animationDelay: '2s' }}></div>
      
      <Navbar />

      <main className="flex-1 w-full max-w-6xl mx-auto flex flex-col justify-center items-center">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>

      <Footer />

    </div>
  );
}

export default App;
