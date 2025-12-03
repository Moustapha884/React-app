import React, { useState } from 'react';
import { LogOut, Search } from 'lucide-react';
import Input from './Input';
import Button from './Button';

const Navbar = ({ user, onLogout }) => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-blue-600">MyApp</h1>
          </div>
          
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <Input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              icon={Search}
            />
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="text-gray-700 hidden sm:block">
              Hi, {user?.email?.split('@')[0] || 'Guest'}
            </span>
            <Button variant="danger" onClick={onLogout}>
              <div className="flex items-center space-x-2">
                <LogOut size={16} />
                <span>Logout</span>
              </div>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;