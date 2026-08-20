import React from "react";

interface ToolTipProps {
  children: React.ReactNode;
  text: string;
  position?: "top" | "bottom" | "left" | "right";
}

const ToolTip = ({
  children,
  text,
  position = "top",
}: ToolTipProps) => {
  const positionStyles = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
  };

  const arrowStyles = {
    top: "top-full left-1/2 -translate-x-1/2 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-gray-900",

    bottom:
      "bottom-full left-1/2 -translate-x-1/2 border-l-4 border-r-4 border-b-4 border-l-transparent border-r-transparent border-b-gray-900",

    left: "left-full top-1/2 -translate-y-1/2 border-t-4 border-b-4 border-l-4 border-t-transparent border-b-transparent border-l-gray-900",

    right:
      "right-full top-1/2 -translate-y-1/2 border-t-4 border-b-4 border-r-4 border-t-transparent border-b-transparent border-r-gray-900",
  };

  return (
    <div className="relative inline-flex group">
      {children}

      <div
        className={`
          absolute z-50
          whitespace-nowrap
          rounded-md
          bg-gray-900
          px-3 py-2
          text-sm font-medium text-white
          opacity-0 invisible scale-95
          transition-all duration-200
          group-hover:visible
          group-hover:opacity-100
          group-hover:scale-100
          pointer-events-none
          shadow-lg
          ${positionStyles[position]}
        `}
      >
        {text}

        <span
          className={`
            absolute w-0 h-0
            ${arrowStyles[position]}
          `}
        />
      </div>
    </div>
  );
};

export default ToolTip;