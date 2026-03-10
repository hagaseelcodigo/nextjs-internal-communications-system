import Link from "next/link";
import { IconType } from "react-icons";

interface ItemProps {
  label: string;  
  icon: IconType;
  href?: string;
  onClick?: () => void;
}

export default function Item({ 
  label, 
  icon: Icon, 
  href, 
  onClick 
}: Readonly<ItemProps>) {
  const className = "flex items-center gap-2 hover:bg-gray-700 rounded-md p-2 cursor-pointer";

  if (href) {
    return (    
      <Link href={href} className={className}>
        <Icon />
        <span className="truncate">
          {label}
        </span>
      </Link>
    );
  }
  
  return (
    <button className={className} onClick={onClick}>
      <Icon />
      <span className="truncate">
        {label}
      </span>
    </button>
  );
}
