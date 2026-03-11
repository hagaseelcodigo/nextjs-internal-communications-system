"use client";

import { RiLogoutBoxLine } from "react-icons/ri";

export default function Logout() {
  const handleLogout = () => {
    console.log("Logout clicked");
  };

  return (
    <button onClick={handleLogout} className="flex items-center gap-2 hover:bg-gray-700 rounded-md p-2 cursor-pointer">
      <RiLogoutBoxLine />
      Logout
    </button>
  );
}
