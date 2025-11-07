'use client';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, Plus, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';


interface MonthlyScheduleData {
  startedFrom: string;
  enabled: boolean;
  timezone: string;
  recurrence: 'daily' | 'weekly' | 'monthly' | 'once';
  time: string[];
  remark: string;
  daysOfMonth: number[];
  monthsOfYear: number[];
}

// Generate days 1-31 for monthly selection
const DAYS_OF_MONTH = Array.from({ length: 31 }, (_, i) => i + 1);

// Month names and numbers
const MONTHS = [
  { number: 1, name: 'January', short: 'Jan' },
  { number: 2, name: 'February', short: 'Feb' },
  { number: 3, name: 'March', short: 'Mar' },
  { number: 4, name: 'April', short: 'Apr' },
  { number: 5, name: 'May', short: 'May' },
  { number: 6, name: 'June', short: 'Jun' },
  { number: 7, name: 'July', short: 'Jul' },
  { number: 8, name: 'August', short: 'Aug' },
  { number: 9, name: 'September', short: 'Sep' },
  { number: 10, name: 'October', short: 'Oct' },
  { number: 11, name: 'November', short: 'Nov' },
  { number: 12, name: 'December', short: 'Dec' }
];

// Common monthly scheduling presets
const MONTHLY_PRESETS = [
  { label: 'First Day', days: [1] },
  { label: 'Mid Month', days: [15] },
  { label: 'Last Day', days: [31] },
  { label: 'First & Last', days: [1, 31] },
  { label: 'Quarterly', days: [1, 8, 15, 22] },
  { label: 'Weekly', days: [1, 8, 15, 22, 29] }
];

// Month selection presets
const MONTH_PRESETS = [
  { label: 'All Year', months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
  { label: 'Quarterly', months: [1, 4, 7, 10] },
  { label: 'Semi-Annual', months: [1, 7] },
  { label: 'Q1', months: [1, 2, 3] },
  { label: 'Q2', months: [4, 5, 6] },
  { label: 'Q3', months: [7, 8, 9] },
    { label: 'Q4', months: [10, 11, 12] }
];

// Common timezones
const commonTimezones = [
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'Europe/London',
  'Europe/Paris',
  'Europe/Berlin',
  'Asia/Tokyo',
  'Asia/Shanghai',
  'Asia/Kolkata',
  'Australia/Sydney',
  'UTC',
];

export default function MonthlySchedulePage({ onFormChange }: { onFormChange?: (data: any) => void }) {
  const [newTime, setNewTime] = useState<string>("18:00");

  const defaultValues: MonthlyScheduleData = {
    startedFrom: new Date().toISOString().slice(0, 16),
    enabled: true,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    recurrence: "monthly",
    time: ["09:00"],
    remark: "",
    daysOfMonth: [1],
    monthsOfYear: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
  };

  const { 
    control, 
    watch, 
    setValue,
    formState: { errors }
  } = useForm<MonthlyScheduleData>({
    defaultValues,
    mode: 'onChange'
  });

  const watchedTime = watch('time');
  const watchedDaysOfMonth = watch('daysOfMonth');
  const watchedMonthsOfYear = watch('monthsOfYear');

  // subscribe to full form state and notify parent
  const watchedAll = useWatch({ control });
  useEffect(() => {
    if (onFormChange) onFormChange(watchedAll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(watchedAll)]);





  const addTime = () => {
    if (newTime && !watchedTime.includes(newTime)) {
      const updatedTimes = [...watchedTime, newTime].sort();
      setValue('time', updatedTimes);
      setNewTime("18:00");
    }
  };

  const removeTime = (timeToRemove: string) => {
    if (watchedTime.length > 1) {
      const updatedTimes = watchedTime.filter(time => time !== timeToRemove);
      setValue('time', updatedTimes);
    }
  };

  const toggleDay = (dayNumber: number) => {
    const currentDays = watchedDaysOfMonth;
    let newDays: number[];
    
    if (currentDays.includes(dayNumber)) {
      // Remove the day if it's already selected (but keep at least one)
      if (currentDays.length > 1) {
        newDays = currentDays.filter(day => day !== dayNumber);
      } else {
        newDays = currentDays; // Don't remove if it's the last day
      }
    } else {
      // Add the day
      newDays = [...currentDays, dayNumber].sort((a, b) => a - b);
    }
    
    setValue('daysOfMonth', newDays);
  };

  const toggleMonth = (monthNumber: number) => {
    const currentMonths = watchedMonthsOfYear;
    let newMonths: number[];
    
    if (currentMonths.includes(monthNumber)) {
      // Remove the month if it's already selected (but keep at least one)
      if (currentMonths.length > 1) {
        newMonths = currentMonths.filter(month => month !== monthNumber);
      } else {
        newMonths = currentMonths; // Don't remove if it's the last month
      }
    } else {
      // Add the month
      newMonths = [...currentMonths, monthNumber].sort((a, b) => a - b);
    }
    
    setValue('monthsOfYear', newMonths);
  };

  const applyDayPreset = (presetDays: number[]) => {
    setValue('daysOfMonth', [...presetDays]);
  };

  const applyMonthPreset = (presetMonths: number[]) => {
    setValue('monthsOfYear', [...presetMonths]);
  };





  const getSelectedMonthNames = () => {
    return watchedMonthsOfYear
      .map(monthNum => MONTHS.find(m => m.number === monthNum)?.short)
      .join(', ');
  };

  return (
    <div>
      <div className="space-y-6">
        


        {/* Start Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Start Date & Time
          </label>
          <Controller
            name="startedFrom"
            control={control}
            rules={{ required: 'Start date is required' }}
            render={({ field }) => (
              <input
                {...field}
                type="datetime-local"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            )}
          />
          {errors.startedFrom && (
            <p className="text-red-500 text-sm mt-1">{errors.startedFrom.message}</p>
          )}
        </div>

        {/* Schedule Enable/Disable */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Schedule Status
          </label>
          <Controller
            name="enabled"
            control={control}
            render={({ field }) => (
              <div className="flex items-center space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    checked={field.value === true}
                    onChange={() => field.onChange(true)}
                    className="mr-2"
                  />
                  <span>Enabled</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    checked={field.value === false}
                    onChange={() => field.onChange(false)}
                    className="mr-2"
                  />
                  <span>Disabled</span>
                </label>
              </div>
            )}
          />
        </div>

        {/* Timezone Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Timezone *
          </label>
          <Controller
            name="timezone"
            control={control}
            rules={{ required: 'Timezone is required' }}
            render={({ field }) => (
              <select
                {...field}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {commonTimezones.map((tz) => (
                  <option key={tz} value={tz}>
                    {tz}
                  </option>
                ))}
              </select>
            )}
          />
          {errors.timezone && (
            <p className="text-red-500 text-sm mt-1">{errors.timezone.message}</p>
          )}
        </div>

        {/* Month Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Months of Year
          </label>
          
          {/* Month Presets */}
          <div className="mb-4">
            <p className="text-xs text-gray-600 mb-2">Quick Presets:</p>
            <div className="flex flex-wrap gap-2">
              {MONTH_PRESETS.map((preset, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => applyMonthPreset(preset.months)}
                  className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Month Selection Grid */}
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 mb-3">
            {MONTHS.map((month) => (
              <button
                key={month.number}
                type="button"
                onClick={() => toggleMonth(month.number)}
                className={`px-3 py-2 text-sm rounded-md border transition-colors ${
                  watchedMonthsOfYear.includes(month.number)
                    ? 'bg-green-600 text-white border-green-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-green-50'
                }`}
              >
                <div className="text-center">
                  <div className="font-medium">{month.short}</div>
                  <div className="text-xs opacity-75">{month.number}</div>
                </div>
              </button>
            ))}
          </div>
          
          <div className="bg-green-50 p-3 rounded-md">
            <p className="text-sm text-green-800">
              <strong>Selected Months:</strong> {getSelectedMonthNames()}
            </p>
          </div>
        </div>

        {/* Monthly Day Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Days of Month
          </label>
          
          {/* Quick Presets */}
          <div className="mb-4">
            <p className="text-xs text-gray-600 mb-2">Quick Presets:</p>
            <div className="flex flex-wrap gap-2">
              {MONTHLY_PRESETS.map((preset, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => applyDayPreset(preset.days)}
                  className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Day Selection Grid */}
          <div className="grid grid-cols-7 gap-2 mb-3">
            {DAYS_OF_MONTH.map((day) => (
              <button
                key={day}
                type="button"
                onClick={() => toggleDay(day)}
                className={`px-2 py-2 text-sm rounded-md border transition-colors ${
                  watchedDaysOfMonth.includes(day)
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-blue-50'
                }`}
              >
                <div className="flex flex-col items-center">
                  <Calendar className="w-3 h-3 mb-1" />
                  <span className="font-medium">{day}</span>
                </div>
              </button>
            ))}
          </div>
          
          <div className="bg-blue-50 p-3 rounded-md">
            <p className="text-sm text-blue-800">
              <strong>Selected Days:</strong> {watchedDaysOfMonth.join(', ')}
            </p>
            <p className="text-xs text-blue-600 mt-1">
              Note: Day 31 will be skipped in months with fewer than 31 days
            </p>
          </div>
        </div>

        {/* Time Management */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Schedule Times
          </label>
          
          {/* Current Times */}
          <div className="space-y-2 mb-3">
            {watchedTime.map((time, index) => (
              <div key={index} className="flex items-center gap-2 p-2 bg-blue-50 rounded-md">
                <Clock className="w-4 h-4 text-blue-600" />
                <span className="font-medium text-blue-800">{time}</span>
                <button
                  type="button"
                  onClick={() => removeTime(time)}
                  className="ml-auto p-1 text-red-600 hover:text-red-800"
                  disabled={watchedTime.length === 1}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Add New Time */}
          <div className="flex gap-2">
            <input
              type="time"
              value={newTime}
              onChange={(e) => setNewTime(e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <Button
              type="button"
              onClick={addTime}
              className="flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Time
            </Button>
          </div>
        </div>

        {/* Remark */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Remark
          </label>
          <Controller
            name="remark"
            control={control}
            render={({ field }) => (
              <textarea
                {...field}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={3}
                placeholder="Enter any remarks or description"
              />
            )}
          />
        </div>

      </div>
    </div>
  );
};