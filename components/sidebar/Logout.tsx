"use client";

import useCurrentUser from "@/hooks/useCurrentUser";
import { signOut } from "next-auth/react";
import { RiLogoutBoxLine } from "react-icons/ri";

export default function Logout() {
  const { data } = useCurrentUser();

  if (!data) {
    return null;
  }

  return (
    <button onClick={() => signOut()} className="flex items-center gap-2 hover:bg-gray-700 rounded-md p-2 cursor-pointer">
      <RiLogoutBoxLine />
      Logout
    </button> 
  );
}
