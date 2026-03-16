import React from "react";
import "./StatsCard.css";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  change?: string;
  trend?: "up" | "down";
}

const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  icon,
  change,
  trend,
}) => {
  return (
    <div className="stats-card-component">
      <div className="stats-icon">{icon}</div>
      <div className="stats-info">
        <span className="stats-title">{title}</span>
        <span className="stats-value">{value}</span>
        {change && (
          <span
            className={`stats-change ${
              trend === "up" ? "trend-up" : "trend-down"
            }`}
          >
            {change}
          </span>
        )}
      </div>
    </div>
  );
};

export default StatsCard;
