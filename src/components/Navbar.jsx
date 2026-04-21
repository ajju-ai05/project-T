import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Keyboard, LogIn, LogOut, User } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  return (
    <header className="w-full z-50 p-6 flex justify-between items-center max-w-6xl mx-auto">
      <Link to="/" className="flex items-center space-x-3 text-text-main group" tabIndex={-1}>
        <div className="p-2 bg-primary-surface rounded-lg border border-white/5 group-hover:bg-white/10 transition-colors">
          <Keyboard className="text-accent" size={24} />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-accent to-text-dim group-hover:from-text-main group-hover:to-accent transition-all">
            TypeFlow
          </h1>
        </div>
      </Link>
      
      <nav>
        {user ? (
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-text-dim text-sm bg-primary-surface px-4 py-2 rounded-full border border-white/5">
              <User size={16} />
              <span>{user.username}</span>
            </div>
            <button 
              onClick={logout}
              className="p-2 text-text-dim hover:text-incorrect transition-colors"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>
        ) : (
          location.pathname !== '/login' && (
            <Link 
              to="/login"
              className="flex items-center space-x-2 text-text-dim hover:text-text-main hover:bg-primary-surface px-4 py-2 rounded-full border border-transparent hover:border-white/5 transition-all"
              tabIndex={-1}
            >
              <LogIn size={18} />
              <span className="font-medium">Login</span>
            </Link>
          )
        )}
      </nav>
    </header>
  );
};

export default Navbar;
