
import React from 'react';

interface SectionHeaderProps {
  title: string;
  description?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, description }) => {
  return (
    <div className="mb-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-2 border-b-4 border-red-500 inline-block pb-1">
        {title}
      </h2>
      {description && <p className="text-gray-600 mt-2">{description}</p>}
    </div>
  );
};

export default SectionHeader;
