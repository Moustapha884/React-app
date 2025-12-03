 import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import Navbar from './Component/Navbar';
import Sidebar from './Component/Sidebar';
import Footer from './Component/Footer';
import Login from './Component/Login';
import Dashboard from './Component/Dashboard';

const App = () => {
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogin = (credentials) => {
    setUser(credentials);
  };

  const handleLogout = () => {
    setUser(null);
    setSidebarOpen(false);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar user={user} onLogout={handleLogout} />
      
      <div className="flex flex-1">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="lg:hidden fixed bottom-4 right-4 z-30 bg-blue-600 text-white p-4 rounded-full shadow-lg"
        >
          <Menu size={24} />
        </button>
        
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        
        <main className="flex-1 overflow-auto">
          <Dashboard user={user} />
        </main>
      </div>
      
      <Footer />
    </div>
  );
};

export default App;