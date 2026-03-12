"use client";

import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";

export default function LogoutButton() {
  const handleLogout = async () => {
    // redirect: true sorgt für einen harten Page-Refresh
    await signOut({ callbackUrl: "/", redirect: true });
  };

  return (
    <button
      onClick={handleLogout}
      className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all shadow-lg shadow-red-900/20 font-medium text-sm active:scale-95"
    >
      <LogOut size={18} />
      <span>Logout</span>
    </button>
  );
}
