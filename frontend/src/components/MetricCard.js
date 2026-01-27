import React from 'react';

export default function MetricCard({ label, value, unit, status = 'success' }) {
  const statusColors = {
    success: 'text-success',
    warning: 'text-warning',
    danger: 'text-danger',
    info: 'text-primary'
  };

  return (
    <div className="metric-card">
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
          {label}
        </p>
        <div className="flex items-baseline gap-2">
          <span className={`text-3xl font-bold ${statusColors[status]}`}>
            {value}
          </span>
          <span className={`text-lg font-semibold ${statusColors[status]}`}>
            {unit}
          </span>
        </div>
      </div>
    </div>
  );
}
