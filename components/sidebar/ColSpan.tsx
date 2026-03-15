"use client";

import { BsBellFill, BsHouseFill } from "react-icons/bs";
import { FaUser } from "react-icons/fa";
import Item from "./Item";
import Logo from "./Logo";
import Logout from "./Logout";

export default function ColSpan() {
  const items = [
    { label: "Home", href: "/", icon: BsHouseFill },
    { label: "Notifications", href: "/notifications", icon: BsBellFill, auth: true },
    { label: "Profile", href: "/user", icon: FaUser, auth: true },
  ];

  return (
    <div className="col-span-1 pl-4">
      <Logo />

      {items.map((item) => (
        <Item 
          key={item.href} 
          label={item.label} 
          href={item.href} 
          icon={item.icon}
          auth={item.auth}
        />
      ))}

      <Logout />
    </div>
  );
}
