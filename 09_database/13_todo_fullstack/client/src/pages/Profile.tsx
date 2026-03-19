//import React from 'react'

import { useAuth } from "../context/AuthContext";


const Profile = () => {
  const {user} = useAuth()
  return (
    <div className="min-h-screen bg-gray-50 ">
      <div className="flex items-center justify-center gap-4">
        <h2>My Profile</h2>
      </div>
    </div>
  );
};

export default Profile;
