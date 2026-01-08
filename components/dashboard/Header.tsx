"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { Bell, Menu, X } from "lucide-react";

interface HeaderProps {
  onMenuClick?: () => void;
  mobileMenuOpen?: boolean;
}

export default function Header({ onMenuClick, mobileMenuOpen }: HeaderProps) {
  const { data: session } = useSession();

  return (
    <div className="sticky top-0 z-10 md:hidden pl-1 pt-1 sm:pl-3 sm:pt-3 bg-gray-900">
      <button
        type="button"
        className="-ml-0.5 -mt-0.5 h-12 w-12 inline-flex items-center justify-center rounded-md text-gray-500 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
        onClick={onMenuClick}
      >
        <span className="sr-only">Open sidebar</span>
        {mobileMenuOpen ? (
          <X className="h-6 w-6 text-white" aria-hidden="true" />
        ) : (
          <Menu className="h-6 w-6 text-white" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}

