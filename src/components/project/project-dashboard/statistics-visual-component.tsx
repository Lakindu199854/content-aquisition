'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    BarElement,
    CategoryScale,
    Chart as ChartJS,
    Legend,
    LinearScale,
    Title,
    Tooltip,
} from 'chart.js';
import { Calendar, Download } from 'lucide-react';
import { useState } from 'react';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

// Hardcoded mock data
const mockData = {
    today: {
        downloads: 1247,
        date: 'November 4th, 2024',
        chartData: [
            { name: '6 AM', downloads: 45 },
            { name: '9 AM', downloads: 123 },
            { name: '12 PM', downloads: 198 },
            { name: '3 PM', downloads: 267 },
            { name: '6 PM', downloads: 234 },
            { name: '9 PM', downloads: 156 },
        ],
        statsData: [
            { title: 'Website', value: '47', icon: '🌐', color: 'text-gray-900' },
            { title: 'Mailbox', value: '847,234', icon: '📧', color: 'text-gray-900' },
            { title: 'WK Mailbox', value: '2,156', icon: '📮', color: 'text-green-600' },
            { title: 'FTP', value: '4,892', icon: '📁', color: 'text-gray-900' },
            { title: 'Manual', value: '1,247', icon: '⬆️', color: 'text-gray-900' },
            { title: 'Errors', value: '2.4%', icon: '⚠️', color: 'text-red-600' }
        ]
    },
    yesterday: {
        downloads: 1198,
        date: 'November 3rd, 2024',
        chartData: [
            { name: '6 AM', downloads: 52 },
            { name: '9 AM', downloads: 134 },
            { name: '12 PM', downloads: 189 },
            { name: '3 PM', downloads: 245 },
            { name: '6 PM', downloads: 267 },
            { name: '9 PM', downloads: 178 },
        ],
        statsData: [
            { title: 'Website', value: '43', icon: '🌐', color: 'text-gray-900' },
            { title: 'Mailbox', value: '798,156', icon: '📧', color: 'text-gray-900' },
            { title: 'WK Mailbox', value: '1,987', icon: '📮', color: 'text-green-600' },
            { title: 'FTP', value: '4,234', icon: '📁', color: 'text-gray-900' },
            { title: 'Manual', value: '1,198', icon: '⬆️', color: 'text-gray-900' },
            { title: 'Errors', value: '3.1%', icon: '⚠️', color: 'text-red-600' }
        ]
    },
    last7days: {
        downloads: 8756,
        date: 'Last 7 days',
        chartData: [
            { name: 'Mon', downloads: 1134 },
            { name: 'Tue', downloads: 1289 },
            { name: 'Wed', downloads: 1456 },
            { name: 'Thu', downloads: 1198 },
            { name: 'Fri', downloads: 1623 },
            { name: 'Sat', downloads: 1009 },
            { name: 'Sun', downloads: 1047 },
        ],
        statsData: [
            { title: 'Website', value: '298', icon: '🌐', color: 'text-gray-900' },
            { title: 'Mailbox', value: '5,634,789', icon: '📧', color: 'text-gray-900' },
            { title: 'WK Mailbox', value: '15,432', icon: '📮', color: 'text-green-600' },
            { title: 'FTP', value: '32,156', icon: '📁', color: 'text-gray-900' },
            { title: 'Manual', value: '8,756', icon: '⬆️', color: 'text-gray-900' },
            { title: 'Errors', value: '1.8%', icon: '⚠️', color: 'text-red-600' }
        ]
    },
    last30days: {
        downloads: 34567,
        date: 'Last 30 days',
        chartData: [
            { name: 'Week 1', downloads: 7834 },
            { name: 'Week 2', downloads: 8945 },
            { name: 'Week 3', downloads: 9123 },
            { name: 'Week 4', downloads: 8665 },
        ],
        statsData: [
            { title: 'Website', value: '1,234', icon: '🌐', color: 'text-gray-900' },
            { title: 'Mailbox', value: '23,456,789', icon: '📧', color: 'text-gray-900' },
            { title: 'WK Mailbox', value: '67,432', icon: '📮', color: 'text-green-600' },
            { title: 'FTP', value: '156,789', icon: '📁', color: 'text-gray-900' },
            { title: 'Manual', value: '34,567', icon: '⬆️', color: 'text-gray-900' },
            { title: 'Errors', value: '0.9%', icon: '⚠️', color: 'text-red-600' }
        ]
    }
};

export function StatisticsComponent() {
    const [dateRange, setDateRange] = useState<'today' | 'yesterday' | 'last7days' | 'last30days'>('today');
    const [isLoading, setIsLoading] = useState(false);

    // Get current data based on selected date range
    const getCurrentData = () => {
        return mockData[dateRange];
    };

    const currentData = getCurrentData();

    // Handle dropdown change with loading simulation
    const handleDateRangeChange = (newDateRange: string) => {
        setIsLoading(true);
        // Simulate loading delay
        setTimeout(() => {
            setDateRange(newDateRange as 'today' | 'yesterday' | 'last7days' | 'last30days');
            setIsLoading(false);
        }, 300);
    };

    return (
        <div className="space-y-6">
            {/* Date Range Dropdown */}
            <div className="flex justify-between items-center">
                <div className="text-xs text-gray-500">
                    Last updated: {new Date().toLocaleString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                        hour12: true
                    })}
                </div>
                
                <div className="flex items-center gap-2">
                    {isLoading && (
                        <div className="mr-4 flex items-center gap-2 text-sm text-gray-500">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                            Loading...
                        </div>
                    )}
                   
                    <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-500" />
                        <select
                            value={dateRange}
                            onChange={(e) => handleDateRangeChange(e.target.value)}
                            disabled={isLoading}
                            className={`px-4 py-2 border border-gray-300 rounded-md bg-white shadow-sm hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm ${
                                isLoading ? 'opacity-50 cursor-not-allowed' : ''
                            }`}
                        >
                            <option value="today">Today&apos;s Statistics</option>
                            <option value="yesterday">Yesterday&apos;s Statistics</option>
                            <option value="last7days">Weekly Summary (7 Days)</option>
                            <option value="last30days">Monthly Summary (30 Days)</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Top Section: Download Statistics (Left) and Chart (Right) */}
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-6 transition-opacity duration-300 ${
                isLoading ? 'opacity-50' : 'opacity-100'
            }`}>
                {/* Left: Download Statistics Card */}
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 hover:border-blue-300 border-2 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <CardHeader className="text-center pb-3">
                        <div className="w-16 h-16 bg-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
                            <Download className="w-8 h-8 text-white" />
                        </div>
                        <CardTitle className="text-2xl text-blue-700">Download Statistics</CardTitle>
                        <p className="text-blue-600 text-sm">
                            Total downloads on {currentData.date}
                        </p>
                    </CardHeader>
                    <CardContent className="text-center">
                        <div className="mb-6">
                            <div className="relative inline-block">
                                <div className="text-6xl font-bold text-blue-600 mb-2">
                                    {currentData.downloads.toLocaleString()}
                                </div>
                                
                            </div>
                            <div className="text-lg text-blue-700 font-medium">
                                Downloads
                            </div>
                        </div>
                        
                       
                    </CardContent>
                </Card>

                {/* Right: Bar Chart */}
                <Card className="bg-white border shadow-sm hover:shadow-md transition-all duration-300 pt-8">
                    
                    <CardContent>
                        <div className="w-full h-[300px]">
                            <Bar
                                data={{
                                    labels: currentData.chartData.map((d: { name: string; downloads: number }) => d.name),
                                    datasets: [
                                        {
                                            label: 'Downloads',
                                            data: currentData.chartData.map((d: { name: string; downloads: number }) => d.downloads),
                                            backgroundColor: '#3b82f6',
                                            borderColor: '#1d4ed8',
                                            borderWidth: 1,
                                            borderRadius: 4,
                                            borderSkipped: false,
                                        },
                                    ],
                                }}
                                options={{
                                    responsive: true,
                                    maintainAspectRatio: false,
                                    plugins: {
                                        legend: {
                                            display: false,
                                        },
                                        tooltip: {
                                            backgroundColor: '#1f2937',
                                            titleColor: 'white',
                                            bodyColor: 'white',
                                            borderColor: '#374151',
                                            borderWidth: 1,
                                            cornerRadius: 6,
                                        },
                                    },
                                    scales: {
                                        x: {
                                            grid: {
                                                display: false,
                                            },
                                            border: {
                                                display: false,
                                            },
                                            ticks: {
                                                color: '#6b7280',
                                                font: {
                                                    size: 12,
                                                },
                                            },
                                        },
                                        y: {
                                            grid: {
                                                color: '#f3f4f6',
                                            },
                                            border: {
                                                display: false,
                                            },
                                            ticks: {
                                                color: '#6b7280',
                                                font: {
                                                    size: 12,
                                                },
                                            },
                                        },
                                    },
                                }}
                            />
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Bottom Section: Stats Cards Grid */}
            <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 transition-opacity duration-300 ${
                isLoading ? 'opacity-50' : 'opacity-100'
            }`}>
                {currentData.statsData.map((stat: { title: string; value: string; icon: string; color: string }) => {
                    // Define colors and backgrounds based on card type
                    const getCardStyles = (title: string) => {
                        switch (title) {
                            case 'Website':
                                return {
                                    bg: 'bg-gradient-to-br from-blue-50 to-blue-100',
                                    border: 'border-blue-200 hover:border-blue-300',
                                  
                                    titleColor: 'text-blue-700',
                                    valueColor: 'text-blue-600'
                                };
                            case 'Mailbox':
                                return {
                                    bg: 'bg-gradient-to-br from-purple-50 to-purple-100',
                                    border: 'border-purple-200 hover:border-purple-300',
                                  
                                    titleColor: 'text-purple-700',
                                    valueColor: 'text-purple-600'
                                };
                            case 'WK Mailbox':
                                return {
                                    bg: 'bg-gradient-to-br from-green-50 to-green-100',
                                    border: 'border-green-200 hover:border-green-300',
                              
                                    titleColor: 'text-green-700',
                                    valueColor: 'text-green-600'
                                };
                            case 'FTP':
                                return {
                                    bg: 'bg-gradient-to-br from-orange-50 to-orange-100',
                                    border: 'border-orange-200 hover:border-orange-300',
                                   
                                    titleColor: 'text-orange-700',
                                    valueColor: 'text-orange-600'
                                };
                            case 'Manual':
                                return {
                                    bg: 'bg-gradient-to-br from-indigo-50 to-indigo-100',
                                    border: 'border-indigo-200 hover:border-indigo-300',
                                  
                                    titleColor: 'text-indigo-700',
                                    valueColor: 'text-indigo-600'
                                };
                            case 'Errors':
                                return {
                                    bg: 'bg-gradient-to-br from-red-50 to-red-100',
                                    border: 'border-red-200 hover:border-red-300',
                                  
                                    titleColor: 'text-red-700',
                                    valueColor: 'text-red-600'
                                };
                            default:
                                return {
                                    bg: 'bg-gradient-to-br from-gray-50 to-gray-100',
                                    border: 'border-gray-200 hover:border-gray-300',
                          
                                    titleColor: 'text-gray-700',
                                    valueColor: 'text-gray-600'
                                };
                        }
                    };

                    const styles = getCardStyles(stat.title);

                    return (
                        <Card 
                            key={stat.title}
                            className={`${styles.bg} ${styles.border} shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-2`}
                        >
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className={`text-sm font-medium ${styles.titleColor}`}>
                                    {stat.title}
                                </CardTitle>
                                <div className="text-2xl">
                                    {stat.icon}
                                </div>
                            </CardHeader>
                            <CardContent className="pt-2">
                                <div className={`text-4xl font-bold ${styles.valueColor}`}>
                                    {stat.value}
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
}