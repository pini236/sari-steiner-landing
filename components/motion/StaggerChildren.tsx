'use client';

interface StaggerChildrenProps {
  children: React.ReactNode;
  staggerDelay?: number;
  className?: string;
}

export function StaggerChildren({
  children,
  className,
}: StaggerChildrenProps) {
  return <div className={className}>{children}</div>;
}

export const staggerItem = {};
