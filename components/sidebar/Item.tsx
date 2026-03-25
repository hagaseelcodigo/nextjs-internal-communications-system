"use client";

import useCurrentUser from "@/hooks/useCurrentUser";
import useLogin from "@/hooks/useLogin";
import Link from "next/link";
import { IconType } from "react-icons";

interface ItemProps {
  label: string; 
  href: string; 
  icon: IconType;
  auth?: boolean;
  alert?: boolean;
}

export default function Item({ 
  label, 
  icon: Icon, 
  href,
  auth,
  alert,
}: ItemProps) {
  const { data } = useCurrentUser();
  const login = useLogin();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (auth && !data) {
      e.preventDefault();
      login.onOpen();
    }
  };

  return (    
    <Link href={href} onClick={handleClick} className="flex items-center gap-2 hover:bg-gray-700 rounded-md p-2 cursor-pointer">
      <Icon />
      <span className="truncate">
        {label}
      </span>
      {alert && <span className="text-orange-500">!</span>}
    </Link>
  );
}
