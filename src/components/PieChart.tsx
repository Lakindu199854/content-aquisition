'use client';
import { CategoryScale, ChartData } from 'chart.js';
import Chart from 'chart.js/auto';
import React from 'react';
import { Pie } from 'react-chartjs-2';
Chart.register(CategoryScale);

interface PieChartProps {
  data: ChartData<
    'pie',
    {
      backgroundColor: string[];
      borderColor: string;
      borderWidth: number;
    }
  >;
}

function PieChart(props: PieChartProps) {
  return (
    <div className="w-36">
      <Pie data={props.data} />
    </div>
  );
}

export default PieChart;
