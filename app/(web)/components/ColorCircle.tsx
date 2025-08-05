"use client";

interface ColorCircleProps {
  color: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeClasses = {
  sm: "w-8 h-8",
  md: "w-9 h-9",
  lg: "w-32 h-32",
};

export const ColorCircle = ({
  color,
  size = "md",
  className = "",
}: ColorCircleProps) => (
  <div
    className={`rounded-3xl ${sizeClasses[size]} ${className}`}
    style={{ backgroundColor: color }}
  />
);
