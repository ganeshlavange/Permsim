"use client";

import { Shield } from 'lucide-react';

const Header = () => {
  return (
    <header className="flex h-16 items-center border-b bg-card px-4 md:px-6">
      <div className="flex items-center gap-2">
        <Shield className="h-6 w-6 text-primary" />
        <h1 className="text-lg font-semibold tracking-wider">PermSim</h1>
      </div>
    </header>
  );
};

export default Header;
