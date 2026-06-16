import React from "react";

interface RadialSpinnerProps {
  size?: "sm" | "md" | "lg";
  color?: string;
  text?: string;
}

export const RadialSpinner: React.FC<RadialSpinnerProps> = ({
  size = "md",
  color = "white",
  text,
}) => {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
  };

  const barSizes = {
    sm: "w-0.5 h-2",
    md: "w-1 h-3",
    lg: "w-1 h-4",
  };

  // Create 12 bars positioned in a circle
  const createBars = () => {
    const bars = [];
    for (let i = 0; i < 12; i++) {
      const rotation = i * 30;
      const delay = i * 0.08;

      bars.push(
        <div
          key={i}
          className={`absolute ${barSizes[size]} bg-${color} rounded-full`}
          style={{
            top: "50%",
            left: "50%",
            transformOrigin: "50% 150%",
            transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
            animation: `radial-fade 1s ease-in-out infinite`,
            animationDelay: `${delay}s`,
            opacity: 0.2,
          }}
        />
      );
    }
    return bars;
  };

  return (
    <div
      className="flex flex-col items-center justify-center space-y-4 radial-fade {
"
    >
      <div className={`${sizeClasses[size]} relative`}>{createBars()}</div>
      {text && (
        <p className={`text-sm text-${color} font-medium animate-pulse`}>
          {text}
        </p>
      )}
    </div>
  );
};
