import React from 'react';
import Input from './Input';
import Button from './Button';

const Dashboard = ({ user }) => {
  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Welcome to Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Total Users</h3>
          <p className="text-4xl font-bold text-blue-600">1,234</p>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Revenue</h3>
          <p className="text-4xl font-bold text-green-600">$45.2K</p>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Active Now</h3>
          <p className="text-4xl font-bold text-purple-600">89</p>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">Component Examples</h3>
        <div className="space-y-4">
          <Input
            label="Sample Input"
            placeholder="Type something..."
            value=""
            onChange={() => {}}
          />
          
          <div className="flex flex-wrap gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="success">Success</Button>
            <Button variant="danger">Danger</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;