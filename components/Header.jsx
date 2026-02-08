"use client";
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';

const VEDRIC_COLORS = {
  teal: '#00a6a6',
  green: '#76ce24',
};

const Header = () => {
  const navLinks = [
    "What We Do", "Industries", "Engineering", "Partnerships", "About", "Insights"
  ];

  return (
    <nav
      className="sticky top-0 z-50 w-full bg-[#E2E4E6] flex items-center justify-center h-[95px]"
      style={{
        boxShadow: '0 6px 24px 2px rgba(0,0,0,0.07)'
      }}
    >
      <div className="w-full max-w-[1200px] flex items-center justify-between px-6 md:px-10 mx-auto" style={{height: "104px"}}>
        {/* 1. Logo Left - Sized to match the image proportions */}
        <div className="flex-shrink-0 flex items-center h-full bg-gray-500 rounded-lg px-2">
          <Image
            src="/images/logo.png"
            alt="Vedric Logo"
            width={260}
            height={75}
            className="object-contain"
            priority
          />
        </div>

        {/* 2. Nav Links - Fixed visibility, spacing, and bold design */}
        <div className="flex flex-1 justify-center px-8">
          <ul className="flex items-center gap-[2rem]">
            {navLinks.map((link) => (
              <li
                key={link}
                className="group flex items-center gap-4 cursor-pointer whitespace-nowrap"
              >
                <span className="text-[16px] font-semibold text-black hover:text-vedricTeal transition-colors">
                  {link}
                </span>
                <ChevronDown
                  size={14}
                  className="text-black group-hover:text-vedricTeal transition-colors mt-0.5"
                  strokeWidth={3}
                />
              </li>
            ))}
          </ul>
        </div>

        <div className="flex-shrink-0">
          <button
            className="text-white font-bold text-[17px] px-12 py-4 rounded-full shadow-md transition-all active:scale-95 hover:brightness-105"
            style={{
              color: "#fff",
              background: `linear-gradient(90deg, ${VEDRIC_COLORS.teal} 0%, ${VEDRIC_COLORS.green} 100%)`,
              boxShadow: '0 4px 15px rgba(0, 166, 166, 0.15)',
              border: "none",
              minWidth: "180px",
              minHeight: "56px"
            }}
          >
            Contact Us
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Header;