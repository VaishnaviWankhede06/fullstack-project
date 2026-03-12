import  { useState, useEffect } from 'react';
import axios from 'axios';

//const BASE_URL = 'http://localhost:5000/api/admin-settings';

const AdminSettings = () => {
  const [passwordForm, setPasswordForm] = useState({
    adminId: '',
    currentPassword: '',
    newPassword: ''
  });

  const [newAdmin, setNewAdmin] = useState({
    name: '',
    email: '',
    password: ''
  });

  const [loginActivity, setLoginActivity] = useState([]);

  const fetchLoginActivity = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin-settings/login-activity');
      setLoginActivity(res.data);
    } catch (error) {
      console.error("Failed to fetch login activity:", error);
    }
  };

  useEffect(() => {
    const storedAdmin = JSON.parse(localStorage.getItem("admin"));
    console.log("Stored Admin:", storedAdmin);
    if (storedAdmin && storedAdmin._id) {
      setPasswordForm((prev) => ({ ...prev, adminId: storedAdmin._id }));
    }
    fetchLoginActivity();
  }, []);

  const handlePasswordChange = async (e) => {
    e.preventDefault();
     
   console.log( passwordForm);
    try {
      await axios.post('http://localhost:5000/api/admin-settings/change-password', passwordForm, {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
     
      alert("Password changed successfully");
      setPasswordForm({ ...passwordForm, currentPassword: '', newPassword: '' });
    } catch {
      alert("Failed to change password");
    }
  };

  const handleAddAdmin = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/admin-settings/add-admin', newAdmin);
      alert("New admin created");
      setNewAdmin({ name: '', email: '', password: '' });
    } catch {
      alert("Failed to add admin");
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-semibold text-[#045366] mb-6">🔐 Admin Settings</h2>

      {/* Change Password */}
      <form onSubmit={handlePasswordChange} className="bg-white p-4 rounded shadow mb-6 space-y-3">
        <h3 className="text-lg font-bold">Change Password</h3>
        <input
          type="password"
          name="currentPassword"
          value={passwordForm.currentPassword}
          onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
          placeholder="Current Password"
          className="w-full border p-2 rounded"
        />
        <input
          type="password"
          name="newPassword"
          value={passwordForm.newPassword}
          onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
          placeholder="New Password"
          className="w-full border p-2 rounded"
        />
        <button type="submit" className="bg-[#045366] text-white px-4 py-2 rounded">Update Password</button>
      </form>

      {/* Add New Admin */}
      <form onSubmit={handleAddAdmin} className="bg-white p-4 rounded shadow mb-6 space-y-3">
        <h3 className="text-lg font-bold">Add Another Admin</h3>
        <input
          type="text"
          name="name"
          value={newAdmin.name}
          onChange={(e) => setNewAdmin({ ...newAdmin, name: e.target.value })}
          placeholder="Name"
          className="w-full border p-2 rounded"
        />
        <input
          type="email"
          name="email"
          value={newAdmin.email}
          onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
          placeholder="Email"
          className="w-full border p-2 rounded"
        />
        <input
          type="password"
          name="password"
          value={newAdmin.password}
          onChange={(e) => setNewAdmin({ ...newAdmin, password: e.target.value })}
          placeholder="Password"
          className="w-full border p-2 rounded"
        />
        <button type="submit" className="bg-[#045366] text-white px-4 py-2 rounded">Add Admin</button>
      </form>

      {/* Login Activity */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="text-lg font-bold mb-2">🕵️ Login Activity</h3>
        <ul className="text-sm text-gray-700 space-y-1">
          {loginActivity.map((log, index) => (
            <li key={index}>
              📅 {log.date} | ⏰ {log.time} | 👤 {log.email} | ✅ {log.status}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AdminSettings;




// Feature	Description
// 🔑 Change Password	Admin can update their own password securely with validation and hashing.
// ➕ Add New Admin	Allows an existing admin to register another admin with unique email.
// 📋 Login Activity	Displays a log (mocked/static) of past admin login attempts or timestamps.

