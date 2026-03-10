"use client";

import { useRouter } from "next/navigation";
import { IoReturnUpBackOutline } from "react-icons/io5";

interface HeaderProps {
	label: string;
	back?: boolean;
}

export default function Header({ label, back = false }: HeaderProps) {
	const router = useRouter();

  return (
    <header className="flex items-center gap-2 mb-4">      
      {back && (
        <button
          onClick={() => router.back()}
          className="px-2 py-1 bg-gray-700 rounded-md"
        >
          <IoReturnUpBackOutline />
        </button>
      )}

			<h1 className="text-4xl font-bold">
				{label}
			</h1>
    </header>
  );
}
