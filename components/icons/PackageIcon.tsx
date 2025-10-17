import React from 'react';

export const PackageIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10.5 8.25h3M12 3v5.25" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 7.5h16.5M12 3a2.25 2.25 0 00-2.25 2.25v.75c0 .414.336.75.75.75h3c.414 0 .75-.336.75-.75v-.75A2.25 2.25 0 0012 3z" />
  </svg>
);
