import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white text-center py-4 mt-auto">
      <span className="text-sm">
        Velmor Hotel | All Rights Reserved &copy; {new Date().getFullYear()}
      </span>
    </footer>
  );
};

export default Footer;
