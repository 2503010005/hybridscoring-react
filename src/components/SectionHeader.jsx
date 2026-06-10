import React from 'react';

export const SectionHeader = ({ icon, title, subtitle }) => {
  return (
    <div className="flex items-start gap-3 border-b border-[#E7DED4]/60 pb-3.5 mb-4">
      <div className="text-[#8B5E3C] mt-0.5">{icon}</div>
      <div>
        <h3 className="text-base font-bold text-[#3E2C23] leading-none">{title} A</h3>
        {subtitle && <p className="text-xs text-[#6F4A2D]/70 font-medium mt-1">{subtitle}</p>}
      </div>
    </div>
  );
};