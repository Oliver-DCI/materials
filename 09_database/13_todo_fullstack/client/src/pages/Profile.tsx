//import React from 'react'

import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user, role, token } = useAuth();

  // Falls der User noch nicht eingeloggt ist oder die Daten laden
  if (!user) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-500 italic">
          Profildaten nicht gefunden oder nicht eingeloggt...
        </p>
      </div>
    );
  }
  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4">
      <div className="flex flex-col items-center justify-center gap-4">
        <h2 className="text2xl font-extrabold">My Profile</h2>
        <div>
          <p>
            <span className="text2xl font-bold">Name: </span>
            {user.username}
          </p>
          <p>
            <span className="text2xl font-bold">Role: </span>
            {user.role}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
