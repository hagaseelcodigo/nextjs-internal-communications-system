"use client";

import Item from "./Item";
import { RiLogoutBoxLine } from "react-icons/ri";

export default function Logout() {
  return (
    <Item 
    	label="Logout" 
      icon={RiLogoutBoxLine} 
      onClick={() => console.log("Logout")}
    />
  );
}
