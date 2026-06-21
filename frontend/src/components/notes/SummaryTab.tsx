import React from 'react';
import ReactMarkdown from 'react-markdown';

interface SummaryTabProps {
  text: string;
}

export const SummaryTab: React.FC<SummaryTabProps> = ({ text }) => {
  return (
    <div className="max-w-[720px] mx-auto prose-notes text-text-primary text-[14px] leading-[1.7]">
      <ReactMarkdown>{text}</ReactMarkdown>
    </div>
  );
};
