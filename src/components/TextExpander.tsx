import { useState } from "react";

interface TextExpanderProps {
  expanded?: boolean;
  className?: string;
  expandButtonText?: string;
  collapseButtonText?: string;
  collapseNumWords?: number;
  buttonColor?: React.CSSProperties["color"];
  children: string;
}

export default function TextExpander({
  expanded = false,
  className = "",
  children,
  expandButtonText = "Show more",
  collapseButtonText = "Show less",
  buttonColor = "#1f09cd",
  collapseNumWords = 10,
}: TextExpanderProps) {
  const [isExpanded, setIsExpanded] = useState(expanded);

  const displayText = isExpanded
    ? children
    : children.split(" ").slice(0, collapseNumWords).join(" ") + "...";
  const buttonText = isExpanded ? collapseButtonText : expandButtonText;

  const buttonStyle = {
    background: "none",
    border: "none",
    font: "inherit",
    cursor: "pointer",
    marginLeft: "6px",
    color: buttonColor,
  };

  return (
    <div className={className}>
      <span>{displayText}</span>
      <button
        style={buttonStyle}
        onClick={() => setIsExpanded((prev) => !prev)}
      >
        {buttonText}
      </button>
    </div>
  );
}
