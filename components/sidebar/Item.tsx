import Link from "next/link";
import { IconType } from "react-icons";

interface ItemProps {
  label: string;  
  icon: IconType;
  href: string;
}

export default function Item({ 
  label, 
  icon: Icon, 
  href,
}: ItemProps) {
  return (    
    <Link href={href} className="flex items-center gap-2 hover:bg-gray-700 rounded-md p-2 cursor-pointer">
      <Icon />
      <span className="truncate">
        {label}
      </span>
    </Link>
  );
}
