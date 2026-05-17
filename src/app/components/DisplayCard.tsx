import React from 'react';

interface DisplayCardProps {
  title: string;
  children: React.ReactNode;
}

export default function DisplayCard({ title, children }: DisplayCardProps) {
  return (
    <div className="card">
      <h3 className="title-md mb-md">{title}</h3>
      <div className="body-md">{children}</div>
    </div>
  );
}
