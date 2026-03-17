"use client";

import { signOut } from "next-auth/react";
import { RiLogoutBoxLine } from "react-icons/ri";

export default function Logout() {
  return (
    <button onClick={() => signOut()} className="flex items-center gap-2 hover:bg-gray-700 rounded-md p-2 cursor-pointer">
      <RiLogoutBoxLine />
      Logout
    </button> 
  );
}
