import React, { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

const LoginForm = () => {
 const [formData, setFormData] = useState({ email: '', password: '' });
 const [error, setError] = useState('');
 const navigate = useNavigate();

 const handleChange = (e) => {
  setFormData({ ...formData, [e.target.name]: e.target.value });
 };

 const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');

  if (!formData.email || !formData.password) {
   setError('Email and password are required.');
   return;
  }

  try {
   const response = await api.post('accounts/login/', formData);
   localStorage.setItem('access', response.data.access);
   localStorage.setItem('refresh', response.data.refresh);
   navigate('/profile');
  } catch (err) {
   setError('Invalid credentials or server error.');
  }
 };

 return (
  <div className="min-h-screen bg-gray-200 flex justify-center items-center p-4">
   <form
    onSubmit={handleSubmit}
    className="bg-white p-8 rounded-2xl w-full max-w-sm shadow-xl"
    style={{ backgroundColor: '#fff', borderRadius: '15px' }} // Adjusted for image look
   >
    <h2 className="text-center text-2xl font-bold mb-8">Social Network Login</h2>

    <div className="space-y-6">
     {/* Email Address */}
     <div>
      <label htmlFor="email" className="block text-gray-700 font-medium mb-1">
       Email Address
      </label>
      <input
       id="email"
       type="email"
       name="email"
       value={formData.email}
       onChange={handleChange}
       className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
       required
      />
     </div>

     {/* Password */}
     <div>
      <label htmlFor="password" className="block text-gray-700 font-medium mb-1">
       Password
      </label>
      <input
       id="password"
       type="password"
       name="password"
       value={formData.password}
       onChange={handleChange}
       className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
       required
      />
     </div>
    </div>
    

    {error && <p className="text-sm text-red-600 my-4 text-center">{error}</p>}

    <button
     type="submit"
     className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold text-lg mt-6 hover:bg-blue-700 transition shadow-lg"
    >
     Login
    </button>

    <p className="mt-4 text-center text-sm text-gray-700">
     Don&apos;t have account?{' '}
     <a href="/signup" className="text-blue-600 hover:underline font-medium">
      Create Account
     </a>
    </p>
   </form>
  </div>
 );
};

export default LoginForm;