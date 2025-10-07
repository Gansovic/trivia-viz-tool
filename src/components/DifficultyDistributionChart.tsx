import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts';
import type { DifficultyDistribution } from '../types/trivia.types';

interface DifficultyDistributionChartProps {
  data: DifficultyDistribution[];
}

const COLORS = {
  Easy: '#4ade80',
  Medium: '#fbbf24',
  Hard: '#f87171',
};

const DifficultyDistributionChart: React.FC<
  DifficultyDistributionChartProps
> = ({ data }) => {
  if (data.length === 0 || data.every((d) => d.count === 0)) {
    return <div className="no-data">No data available</div>;
  }

  // Filter out difficulties with 0 count
  const filteredData = data.filter((d) => d.count > 0);

  return (
    <ResponsiveContainer width="100%" height={400}>
      <PieChart>
        <Pie
          data={filteredData as any}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={(props: any) =>
            `${props.difficulty}: ${(props.percent * 100).toFixed(0)}%`
          }
          outerRadius={120}
          fill="#8884d8"
          dataKey="count"
        >
          {filteredData.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={COLORS[entry.difficulty as keyof typeof COLORS]}
            />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default DifficultyDistributionChart;
