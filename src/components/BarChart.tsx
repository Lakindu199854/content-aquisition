'use client';
import { CategoryScale, ChartData } from 'chart.js';
import Chart from 'chart.js/auto';
import React from 'react';
import { Bar } from 'react-chartjs-2';
Chart.register(CategoryScale);

interface BarChartProps {
  data: ChartData<
    'bar',
    {
      data: number[];
      backgroundColor: string[];
      borderColor: string;
      borderWidth: number;
    },
    string
  >;
}

function BarChart(props: BarChartProps) {
  return (
    <div>
      <Bar data={props.data} />
    </div>
  );
}

export default BarChart;
