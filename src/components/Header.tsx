import React from 'react';

interface HeaderProps {
  categories: string[];
}

export default function Header({ categories }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-neutral-900/90 backdrop-blur-md border-b border-neutral-800">
      <div className="flex flex-col items-center pt-4 pb-2">
        <div className="w-24 h-24 bg-neutral-800 rounded-full flex items-center justify-center mb-2 overflow-hidden border border-neutral-700">
          {/* Logo */}
          <img src="/logo.png" alt="Logo La Pica Del Nacho" className="w-full h-full object-contain p-1" />
        </div>
        <h1 className="text-xl font-bold text-white tracking-wide uppercase">La Picá Del Nacho</h1>
        <p className="text-sm text-neutral-400">Food Truck - Abierto 24/7</p>
      </div>

      <nav className="flex overflow-x-auto no-scrollbar gap-2 px-4 py-3 pb-4">
        {categories.map((cat) => (
          <a 
            key={cat} 
            href={`#${cat.replace(/\s+/g, '-').toLowerCase()}`}
            className="whitespace-nowrap px-4 py-1.5 rounded-full bg-neutral-800 text-neutral-300 text-sm font-medium hover:bg-orange-500 hover:text-white transition-colors duration-200"
          >
            {cat}
          </a>
        ))}
      </nav>
    </header>
  );
}
