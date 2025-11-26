import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white py-8 border-t border-gray-100">
      <div className="container mx-auto text-center px-4">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} <span className="font-bold text-gray-700">Priyansh Kumar</span>. All rights reserved.
        </p>
        <p className="text-gray-400 text-xs mt-2">
          Designed with React & Tailwind CSS
        </p>
      </div>
    </footer>
  );
};

export default Footer;