import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { CategoryDistribution } from '../types/trivia.types';

interface CategoryDistributionChartProps {
  data: CategoryDistribution[];
}

const CategoryDistributionChart: React.FC<CategoryDistributionChartProps> = ({
  data,
}) => {
  if (data.length === 0) {
    return <div className="no-data">No data available</div>;
  }

  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart
        data={data}
        margin={{
          top: 20,
          right: 30,
          left: 20,
          bottom: 100,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          dataKey="category"
          angle={-45}
          textAnchor="end"
          height={150}
          interval={0}
          tick={{ fontSize: 12 }}
        />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="count" fill="#8884d8" name="Number of Questions" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default CategoryDistributionChart;
