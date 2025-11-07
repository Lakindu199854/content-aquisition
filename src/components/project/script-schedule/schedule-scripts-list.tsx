'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Calendar,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Clock,
  Info,
  MoreVertical,
  Play,
  Plus,
  Power,
  Search,
  Square,
  ZapOff
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { ScheduleInfoModal } from './schedule-info-modal';

// Define Filter Types
type FilterType = 'all' | 'today' | 'failed';

// Updated ScheduleItem interface to include 'FAILED' status
interface ScheduleItem {
  id: string;
  scriptId: string;
  ownerId: string;
  startedFrom: string;
  status: 'RUNNING' | 'STOPPED' | 'NEW' | 'FAILED';
  recurrence?: string;
  daysOfWeek?: string[];
  daysOfMonth?: string[];
  time: string[];
  remark?: string;
  createdAt: string;
  updatedAt: string;
  urls?: string[];
}

// Helper function to check if a schedule runs today (simplified logic for mock)
const isScheduleForToday = (schedule: ScheduleItem): boolean => {
  // Use the current date based on the user's local time (or server time in a real app)
  const today = new Date();
  const dayOfWeek = today.toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase();
  const dayOfMonth = today.getDate().toString();

  // Check Daily recurrence
  if (schedule.recurrence === 'daily') {
    return true;
  }
  // Check Weekly recurrence
  if (schedule.daysOfWeek?.includes(dayOfWeek)) {
    return true;
  }
  // Check Monthly recurrence
  if (schedule.daysOfMonth?.includes(dayOfMonth)) {
    return true;
  }
  
  // Fallback: If the schedule was created or updated today (for simple mock data testing)
  const updatedDate = new Date(schedule.updatedAt).toDateString();
  const todayString = today.toDateString();
  if (updatedDate === todayString) {
      return true;
  }

  return false;
};


// Mock Data (with FAILED status added)
const mockSchedules: ScheduleItem[] = [
  {
    id: 'SCH-001',
    scriptId: 'SCR-101',
    ownerId: 'USR-001',
    startedFrom: 'server-01',
    status: 'RUNNING',
    recurrence: 'daily',
    time: ['08:00 AM', '02:00 PM', '08:00 PM'],
    remark: 'Crawls product data every 6 hours.',
    createdAt: '2025-10-20T10:00:00Z',
    updatedAt: '2025-10-29T12:00:00Z', // Updated date to potentially show in 'today' filter
    urls: [
      'https://example.com/api/products',
      'https://example.com/api/inventory',
    ],
  },
  {
    id: 'SCH-002',
    scriptId: 'SCR-102',
    ownerId: 'USR-002',
    startedFrom: 'server-02',
    status: 'FAILED',
    daysOfWeek: ['MONDAY', 'WEDNESDAY', 'FRIDAY'],
    time: ['07:30 AM'],
    remark: 'Weekly supplier feed update.',
    createdAt: '2025-10-10T09:00:00Z',
    updatedAt: '2025-10-15T10:30:00Z',
    urls: ['https://supplier.example.com/feed'],
  },
  {
    id: 'SCH-003',
    scriptId: 'SCR-103',
    ownerId: 'USR-003',
    startedFrom: 'server-03',
    status: 'NEW',
    daysOfMonth: ['1', '15', '30'],
    time: ['06:00 AM'],
    remark: 'Monthly report generation.',
    createdAt: '2025-09-25T08:00:00Z',
    updatedAt: '2025-10-01T08:30:00Z',
    urls: ['https://reports.example.com/generate'],
  },
  {
    id: 'SCH-004',
    scriptId: 'SCR-104',
    ownerId: 'USR-004',
    startedFrom: 'server-04',
    status: 'RUNNING',
    recurrence: 'daily',
    time: ['09:00 AM'],
    remark: 'Daily backup process.',
    createdAt: '2025-10-15T08:00:00Z',
    updatedAt: '2025-10-29T09:00:00Z', // Updated date to potentially show in 'today' filter
    urls: ['https://backup.example.com/daily'],
  },
  {
    id: 'SCH-005',
    scriptId: 'SCR-105',
    ownerId: 'USR-005',
    startedFrom: 'server-05',
    status: 'STOPPED',
    recurrence: 'daily',
    time: ['11:00 PM'],
    remark: 'Nightly data sync.',
    createdAt: '2025-10-05T08:00:00Z',
    updatedAt: '2025-10-20T11:00:00Z',
    urls: ['https://sync.example.com/nightly'],
  },
  {
    id: 'SCH-006',
    scriptId: 'SCR-106',
    ownerId: 'USR-006',
    startedFrom: 'server-06',
    status: 'NEW',
    daysOfWeek: ['TUESDAY', 'THURSDAY'],
    time: ['03:00 PM'],
    remark: 'Bi-weekly cleanup task.',
    createdAt: '2025-10-12T08:00:00Z',
    updatedAt: '2025-10-25T03:00:00Z',
    urls: ['https://cleanup.example.com/task'],
  },
  {
    id: 'SCH-007',
    scriptId: 'SCR-107',
    ownerId: 'USR-007',
    startedFrom: 'server-07',
    status: 'FAILED',
    recurrence: 'daily',
    time: ['10:00 AM'],
    remark: 'Another failed run.',
    createdAt: '2025-10-29T05:00:00Z',
    updatedAt: '2025-10-29T10:00:00Z', // Updated date to potentially show in 'today' filter
    urls: ['https://error-log.example.com/data'],
  },
];

const ITEMS_PER_PAGE = 5;

export function SchedulerListComponent({ projectId }: { projectId: string }) {
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const [selectedSchedule, setSelectedSchedule] = useState<ScheduleItem | null>(null);
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [schedules, setSchedules] = useState<ScheduleItem[]>(mockSchedules);
  // NEW STATE: Filter and Search
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [searchTerm, setSearchTerm] = useState('');
  // Bulk selection state
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  // Memoized Filtered and Searched Schedules
  const filteredSchedules = useMemo(() => {
    let list = schedules;
    const lowerCaseSearchTerm = searchTerm.toLowerCase();

    // 1. Apply Filter
    if (activeFilter === 'today') {
      list = list.filter(isScheduleForToday);
    } else if (activeFilter === 'failed') {
      list = list.filter((s) => s.status === 'FAILED');
    }

    // 2. Apply Search (by website/url, ID, or remark)
    if (lowerCaseSearchTerm) {
      list = list.filter((schedule) =>
        schedule.urls?.some((url) => url.toLowerCase().includes(lowerCaseSearchTerm)) || // Search in URLs
        schedule.id.toLowerCase().includes(lowerCaseSearchTerm) || // Search by ID
        schedule.remark?.toLowerCase().includes(lowerCaseSearchTerm) // Search by remark
      );
    }

    return list;
  }, [schedules, activeFilter, searchTerm]);

  // Pagination logic now uses the filteredSchedules
  const totalPages = Math.ceil(filteredSchedules.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentSchedules = filteredSchedules.slice(startIndex, endIndex);

  const getStatusColor = (status: ScheduleItem['status']) => {
    switch (status) {
      case 'RUNNING':
        return 'bg-green-500 text-white';
      case 'STOPPED':
        return 'bg-red-500 text-white';
      case 'NEW':
        return 'bg-blue-500 text-white';
      case 'FAILED':
        return 'bg-yellow-600 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getRecurrenceText = (schedule: ScheduleItem) => {
    if (schedule.daysOfWeek?.length) {
      return `Weekly on ${schedule.daysOfWeek.join(', ')}`;
    }
    if (schedule.daysOfMonth?.length) {
      return `Monthly on ${schedule.daysOfMonth.join(', ')}`;
    }
    return schedule.recurrence
      ? schedule.recurrence.charAt(0).toUpperCase() +
          schedule.recurrence.slice(1)
      : 'Daily';
  };

  const handleInfoClick = (schedule: ScheduleItem) => {
    setSelectedSchedule(schedule);
    setIsInfoModalOpen(true);
  };

  const handleToggleSchedule = (id: string) => {
    setSchedules(prevSchedules =>
      prevSchedules.map(schedule =>
        schedule.id === id
          ? {
              ...schedule,
              status: schedule.status === 'RUNNING' ? 'STOPPED' : 'RUNNING'
            }
          : schedule
      )
    );
  };

  const handleManualRun = (id: string) => {
    console.log(`Manual run schedule: ${id}`);
  };

  const toggleDropdown = (id: string) => {
    setDropdownOpen(dropdownOpen === id ? null : id);
  };

  const handleDropdownAction = (
    id: string,
    action: 'view' | 'edit' | 'delete'
  ) => {
    console.log(`${action} schedule: ${id}`);
    setDropdownOpen(null);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    setDropdownOpen(null);
  };

  // Reset page when filter/search changes
  const handleFilterChange = (filter: FilterType) => {
    setActiveFilter(filter);
    setCurrentPage(1);
    setDropdownOpen(null);
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
    setCurrentPage(1);
    setDropdownOpen(null);
  };

  // Bulk selection handlers
  const toggleSelectAll = () => {
    if (selectedIds.size === currentSchedules.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(currentSchedules.map((s) => s.id)));
    }
  };

  const toggleSelectOne = (id: string) => {
    const newSet = new Set(selectedIds);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setSelectedIds(newSet);
  };

  const handleBulkActivate = () => {
    setSchedules((prevSchedules) =>
      prevSchedules.map((schedule) =>
        selectedIds.has(schedule.id)
          ? { ...schedule, status: 'RUNNING' as const }
          : schedule
      )
    );
  };

  const handleBulkDeactivate = () => {
    setSchedules((prevSchedules) =>
      prevSchedules.map((schedule) =>
        selectedIds.has(schedule.id)
          ? { ...schedule, status: 'STOPPED' as const }
          : schedule
      )
    );
  };

  const handleBulkRun = () => {
    console.log('Bulk run schedules:', Array.from(selectedIds));
  };

  const handleBulkToggle = () => {
    const selectedSchedules = schedules.filter(s => selectedIds.has(s.id));
    const hasAnyActive = selectedSchedules.some(s => s.status === 'RUNNING');
    
    if (hasAnyActive) {
      // If any are active, deactivate all
      handleBulkDeactivate();
    } else {
      // If none are active, activate all
      handleBulkActivate();
    }
  };

  const isAllSelected = currentSchedules.length > 0 && selectedIds.size === currentSchedules.length;
  
  // Check if any selected schedules are active
  const selectedSchedules = schedules.filter(s => selectedIds.has(s.id));
  const hasAnyActive = selectedSchedules.some(s => s.status === 'RUNNING');
  const allActive = selectedSchedules.length > 0 && selectedSchedules.every(s => s.status === 'RUNNING');

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="text-lg font-semibold">
            All Scripts ({filteredSchedules.length} of {schedules.length})
          </div>
          <Button
            className="flex items-center gap-2"
            onClick={() => window.location.href = `/projects/${projectId}/script-schedule/new`}
          >
            <Plus className="w-4 h-4" />
            Add Script
          </Button>
        </div>

        {/* --- Bulk Actions Bar --- */}
        {selectedIds.size > 0 && (
          <div className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-md">
            <span className="text-sm font-medium text-blue-900">
              {selectedIds.size} selected
            </span>
            <div className="flex gap-2 ml-auto">
              <Button
                size="sm"
                variant="outline"
                className={`${
                  allActive
                    ? 'border-red-500 text-red-600 hover:bg-red-50'
                    : 'border-green-500 text-green-600 hover:bg-green-50'
                }`}
                onClick={handleBulkToggle}
              >
                <Power className="w-3 h-3 mr-1" />
                {allActive ? 'Deactivate All' : hasAnyActive ? 'Toggle Active' : 'Activate All'}
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="border-blue-500 text-blue-600 hover:bg-blue-50"
                onClick={handleBulkRun}
              >
                <Play className="w-3 h-3 mr-1" />
                Run All
              </Button>
            </div>
          </div>
        )}

        {/* --- Filter and Search Bar --- */}
        <div className="flex flex-col md:flex-row gap-4 justify-between">
          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant={activeFilter === 'all' ? 'default' : 'outline'}
              onClick={() => handleFilterChange('all')}
              className="flex items-center gap-1"
            >
              All Schedules
            </Button>
            <Button
              variant={activeFilter === 'today' ? 'default' : 'outline'}
              onClick={() => handleFilterChange('today')}
              className="flex items-center gap-1"
            >
              <Calendar className="w-4 h-4" />
              Today&apos;s
            </Button>
            <Button
              variant={activeFilter === 'failed' ? 'default' : 'outline'}
              onClick={() => handleFilterChange('failed')}
              className="flex items-center gap-1"
            >
              <ZapOff className="w-4 h-4" />
              Failed
            </Button>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <Input
              type="text"
              placeholder="Search by URL or ID..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="pl-10"
            />
          </div>
        </div>
        {/* --- End Filter and Search Bar --- */}
        
        <div className="grid grid-cols-1 gap-4">
          {currentSchedules.length > 0 ? (
            <>
              {/* Select All Row */}
              <div className="flex items-center gap-3 p-3 bg-gray-50 border rounded-md">
                <button
                  onClick={toggleSelectAll}
                  className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900"
                >
                  {isAllSelected ? (
                    <CheckSquare className="w-5 h-5 text-blue-600" />
                  ) : (
                    <Square className="w-5 h-5 text-gray-400" />
                  )}
                  Select All on This Page
                </button>
              </div>

              {currentSchedules.map((schedule) => (
              <Card
                key={schedule.id}
                className="hover:shadow-md transition-shadow"
              >
                <div className="flex">
                  {/* Checkbox Column */}
                  <div className="flex items-center justify-center p-4 border-r">
                    <button
                      onClick={() => toggleSelectOne(schedule.id)}
                      className="hover:bg-gray-100 rounded p-1"
                    >
                      {selectedIds.has(schedule.id) ? (
                        <CheckSquare className="w-5 h-5 text-blue-600" />
                      ) : (
                        <Square className="w-5 h-5 text-gray-400" />
                      )}
                    </button>
                  </div>

                  <div className="flex-1">
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <CardTitle className="text-lg">{schedule.id}</CardTitle>
                      </div>

                      <div className="flex items-center gap-2">
                        <Badge className={getStatusColor(schedule.status)}>
                          {schedule.status}
                        </Badge>
                        <span className="text-sm text-gray-600">
                          {getRecurrenceText(schedule)}
                        </span>
                      </div>
                    </CardHeader>

                    <CardContent className="pt-0">
                      <div className="flex items-center flex-wrap gap-2">
                        <p className="text-sm font-medium whitespace-nowrap">
                          Execution Times:
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {schedule.time.map((time, i) => (
                            <Badge 
                              key={i} 
                              variant="outline" 
                              className="text-xs font-normal"
                            >
                              {time}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </div>

                  <div className="flex flex-col justify-between p-4 border-l">
                    <div className="relative ml-auto">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleDropdown(schedule.id)}
                      >
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                      {dropdownOpen === schedule.id && (
                        <div className="absolute right-0 top-8 w-48 bg-white border rounded-md shadow-lg z-10">
                          {['edit', 'delete'].map((action) => (
                            <button
                              key={action}
                              className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                                action === 'delete' ? 'text-red-600' : ''
                              }`}
                              onClick={() =>
                                handleDropdownAction(schedule.id, action as any)
                              }
                            >
                              {action === 'edit' && 'Edit Schedule'}
                              {action === 'delete' && 'Delete Schedule'}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className={`${
                          schedule.status === 'RUNNING'
                            ? 'border-green-500 text-green-600 hover:bg-green-50'
                            : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                        }`}
                        onClick={() => handleToggleSchedule(schedule.id)}
                      >
                        <Power className="w-3 h-3 mr-1" />
                        {schedule.status === 'RUNNING' ? 'Active' : 'Inactive'}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-blue-500 text-blue-600 hover:bg-blue-50"
                        onClick={() => handleManualRun(schedule.id)}
                      >
                        <Play className="w-3 h-3 mr-1" />
                        Run
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-purple-500 text-purple-600 hover:bg-purple-50"
                        onClick={() => handleInfoClick(schedule)}
                      >
                        <Info className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
            </>
          ) : (
             <div className="text-center py-10 text-gray-500">
                No schedules found matching the current filters or search term.
             </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t pt-4">
            <div className="text-sm text-gray-600">
              Showing {startIndex + 1} to {Math.min(endIndex, filteredSchedules.length)} of{' '}
              {filteredSchedules.length} schedules
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </Button>
              
              <div className="flex gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <Button
                    key={page}
                    variant={currentPage === page ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => handlePageChange(page)}
                    className="w-9"
                  >
                    {page}
                  </Button>
                ))}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </div>

      <ScheduleInfoModal
        schedule={selectedSchedule}
        isOpen={isInfoModalOpen}
        onClose={() => setIsInfoModalOpen(false)}
      />
    </>
  );
}