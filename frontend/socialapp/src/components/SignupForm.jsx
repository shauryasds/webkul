import React, { useState } from 'react';
import api from '../api'; // Axios instance preconfigured with baseURL and JWT headers if any
import { useNavigate } from 'react-router-dom';

const SignupForm = () => {
 const [formData, setFormData] = useState({
  fullName: '',
  dateOfBirth: '',
  email: '',
  password: '',
  rePassword: '',
  profilePic: null,
 });
 const [error, setError] = useState('');
 const navigate = useNavigate();

 const handleChange = (e) => {
  const { name, value, files } = e.target;
  setFormData({
   ...formData,
   [name]: files ? files[0] : value,
  });
 };

 const validate = () => {
  const { fullName, email, password, rePassword, dateOfBirth, profilePic } = formData;

  if (!fullName || !email || !password || !rePassword || !dateOfBirth) {
   setError('All fields are required.');
   return false;
  }
  if (password !== rePassword) {
   setError('Passwords do not match.');
   return false;
  }
  if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password)) {
   setError('Password must be at least 8 characters with uppercase, lowercase, digit, and special character.');
   return false;
  }
  if (profilePic && profilePic.size > 2 * 1024 * 1024) {
   setError('Profile picture size must be less than 2MB.');
   return false;
  }
  setError('');
  return true;
 };

 const handleSubmit = async (e) => {
  e.preventDefault();
  if (!validate()) return;

  const data = new FormData();
  data.append('full_name', formData.fullName);
  data.append('date_of_birth', formData.dateOfBirth);
  data.append('email', formData.email);
  data.append('password', formData.password);
  data.append('confirm_password', formData.rePassword);

  if (formData.profilePic) {
   data.append('profile_picture', formData.profilePic);
  }

  try {
   await api.post('accounts/signup/', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
   });
   alert('Signup successful! Please login.');
   navigate('/login');
  } catch (err) {
   setError(err.response?.data?.email || err.response?.data || 'Signup failed. Try again.');
  }
 };

 return (
  <div className="min-h-screen bg-gray-200 flex justify-center items-center p-4">
   <form
    onSubmit={handleSubmit}
    className="bg-white p-8 rounded-2xl w-full max-w-md shadow-xl"
    style={{ backgroundColor: '#fff', borderRadius: '15px' }} // Adjusted for image look
   >
    <h2 className="text-center text-2xl font-bold mb-6">Join Social Network</h2>

    <div className="flex flex-col items-center mb-6">
     {/* Profile Picture Display */}
     {formData.profilePic ? (
      <img
       src={URL.createObjectURL(formData.profilePic)}
       alt="Profile Preview"
       className="rounded-full h-24 w-24 object-cover mb-2"
      />
     ) : (
      <div className="rounded-full bg-gray-300 h-24 w-24 mb-2 flex items-center justify-center text-gray-500">
       {/* Placeholder icon matching the image */}
       <svg
        className="h-full w-full text-gray-500 p-2"
        fill="currentColor"
        viewBox="0 0 24 24"
       >
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
       </svg>
      </div>
     )}

     <label
      htmlFor="profilePic"
      className="cursor-pointer text-blue-600 text-sm hover:underline border border-blue-400 px-3 py-1 rounded-full"
      style={{ padding: '6px 12px' }} // Fine-tune padding to match image button size
     >
      Upload Profile Pic
     </label>
     <input
      id="profilePic"
      name="profilePic"
      type="file"
      accept="image/*"
      onChange={handleChange}
      className="hidden"
     />
    </div>

    {/* Full Name */}
    <label htmlFor="fullName" className="block text-gray-700 font-medium mb-1">
     Full Name
    </label>
    <input
     id="fullName"
     type="text"
     name="fullName"
     value={formData.fullName}
     onChange={handleChange}
     placeholder="John Doe"
     className="w-full mb-4 p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
    />

    {/* Date of Birth */}
    <label htmlFor="dateOfBirth" className="block text-gray-700 font-medium mb-1">
     Date of Birth
    </label>
    <div className="relative mb-4">
     <input
      id="dateOfBirth"
      type="text" // Changed to text to display placeholder like in image
      onFocus={(e) => (e.target.type = 'date')} // Switch to date on focus
      onBlur={(e) => {
       if (!e.target.value) e.target.type = 'text';
      }}
      name="dateOfBirth"
      value={formData.dateOfBirth}
      onChange={handleChange}
      placeholder="dd/mm/yyyy"
      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
     />
     {/* Calendar icon for visual consistency */}
     <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
      <svg
       className="h-5 w-5 text-gray-400"
       fill="none"
       stroke="currentColor"
       viewBox="0 0 24 24"
       xmlns="http://www.w3.org/2000/svg"
      >
       <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
       />
      </svg>
     </div>
    </div>

    {/* Email Address */}
    <label htmlFor="email" className="block text-gray-700 font-medium mb-1">
     Email Address
    </label>
    <input
     id="email"
     type="email"
     name="email"
     value={formData.email}
     onChange={handleChange}
     placeholder=""
     className="w-full mb-4 p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
    />

    {/* Password Fields */}
    <div className="flex space-x-4 mb-1">
     <div className="flex-1">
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
      />
     </div>
     <div className="flex-1">
      <label htmlFor="rePassword" className="block text-gray-700 font-medium mb-1">
       Re - Password
      </label>
      <input
       id="rePassword"
       type="password"
       name="rePassword"
       value={formData.rePassword}
       onChange={handleChange}
       className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
      />
     </div>
    </div>

    <p className="text-xs text-gray-500 mb-6">
     Use A-Z, a-z, 0-9, !@#$%&amp;* in password
    </p>

    {error && <p className="text-sm text-red-600 mb-4 text-center">{error}</p>}

    <button
     type="submit"
     className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold text-lg hover:bg-blue-700 transition shadow-lg"
    >
     Sign Up
    </button>
   </form>
  </div>
 );
};

export default SignupForm;