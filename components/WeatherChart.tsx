
import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { ChartData, MetricOption } from '../types';

interface WeatherChartProps {
  data: ChartData;
  metric: MetricOption;
}

const WeatherChart: React.FC<WeatherChartProps> = ({ data, metric }) => {
  return (
    <div className="bg-slate-800 p-4 sm:p-6 rounded-xl shadow-2xl h-96">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{
            top: 5,
            right: 20,
            left: 10,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
          <XAxis 
            dataKey="date" 
            stroke="#94a3b8" 
            tick={{ fontSize: 12 }} 
            tickFormatter={(tick) => new Date(tick).toLocaleDateString('ko-KR', { month: 'short', day: 'numeric' })}
          />
          <YAxis stroke="#94a3b8" tick={{ fontSize: 12 }} unit={metric.unit} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1e293b',
              border: '1px solid #334155',
              color: '#f1f5f9',
              borderRadius: '0.5rem'
            }}
            labelStyle={{ color: '#cbd5e1' }}
            formatter={(value: number) => [`${value} ${metric.unit}`, metric.name]}
          />
          <Legend wrapperStyle={{ color: '#f1f5f9' }} />
          <Line
            type="monotone"
            dataKey="value"
            name={metric.name}
            stroke={metric.color}
            strokeWidth={2}
            dot={{ r: 2, fill: metric.color }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default WeatherChart;
