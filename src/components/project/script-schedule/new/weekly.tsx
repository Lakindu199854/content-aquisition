'use client';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, Plus, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';

interface WeeklyScheduleData {
  startedFrom: string;
  enabled: boolean;
  timezone: string;
  recurrence: 'daily' | 'weekly' | 'monthly' | 'once';
  time: string[];
  remark: string;
  daysOfWeek: string[];
}



const DAYS_OF_WEEK = [
  { value: 'MONDAY', label: 'Monday', short: 'Mon' },
  { value: 'TUESDAY', label: 'Tuesday', short: 'Tue' },
  { value: 'WEDNESDAY', label: 'Wednesday', short: 'Wed' },
  { value: 'THURSDAY', label: 'Thursday', short: 'Thu' },
  { value: 'FRIDAY', label: 'Friday', short: 'Fri' },
  { value: 'SATURDAY', label: 'Saturday', short: 'Sat' },
  { value: 'SUNDAY', label: 'Sunday', short: 'Sun' }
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



export default function WeeklySchedulePage({ onFormChange }: { onFormChange?: (data: any) => void }) {
  const {
    control,
    watch,
    setValue,
    formState: { errors }
  } = useForm<WeeklyScheduleData>({
    defaultValues: {
      startedFrom: new Date().toISOString().slice(0, 16),
      enabled: true,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      recurrence: "weekly",
      time: ["10:00"],
      remark: "",
      daysOfWeek: ["MONDAY"]
    }
  });

  const [newTime, setNewTime] = useState<string>("16:00");

  const watchedValues = watch();

  // subscribe to form values and notify parent
  const watchedAll = useWatch({ control });
  useEffect(() => {
    if (onFormChange) onFormChange(watchedAll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(watchedAll)]);

  const addTime = () => {
    const currentTimes = watchedValues.time || [];
    if (newTime && !currentTimes.includes(newTime)) {
      const newTimes = [...currentTimes, newTime].sort();
      setValue('time', newTimes);
      setNewTime("16:00");
    }
  };

  const removeTime = (timeToRemove: string) => {
    const currentTimes = watchedValues.time || [];
    if (currentTimes.length > 1) {
      const newTimes = currentTimes.filter(time => time !== timeToRemove);
      setValue('time', newTimes);
    }
  };

  const toggleDay = (dayValue: string) => {
    const currentDays = watchedValues.daysOfWeek || [];
    let newDays: string[];
    
    if (currentDays.includes(dayValue)) {
      // Remove the day if it's already selected (but keep at least one)
      if (currentDays.length > 1) {
        newDays = currentDays.filter(day => day !== dayValue);
      } else {
        newDays = currentDays; // Don't remove if it's the last day
      }
    } else {
      // Add the day
      newDays = [...currentDays, dayValue];
    }
    
    setValue('daysOfWeek', newDays);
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
            render={({ field }) => (
              <input
                {...field}
                type="datetime-local"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            )}
          />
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

        {/* Days of Week Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Days of Week *
          </label>
          <div className="grid grid-cols-7 gap-2">
            {DAYS_OF_WEEK.map((day) => (
              <button
                key={day.value}
                type="button"
                onClick={() => toggleDay(day.value)}
                className={`px-3 py-2 text-sm rounded-md border transition-colors ${
                  watchedValues.daysOfWeek?.includes(day.value)
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-blue-50'
                }`}
              >
                <div className="flex flex-col items-center">
                  <Calendar className="w-4 h-4 mb-1" />
                  <span className="font-medium">{day.short}</span>
                </div>
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Selected: {watchedValues.daysOfWeek?.join(', ')}
          </p>
          {errors.daysOfWeek && (
            <p className="text-red-500 text-sm mt-1">At least one day must be selected</p>
          )}
        </div>

        {/* Time Management */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Schedule Times *
          </label>
          
          {/* Current Times */}
          <div className="space-y-2 mb-3">
            {watchedValues.time?.map((time, index) => (
              <div key={index} className="flex items-center gap-2 p-2 bg-blue-50 rounded-md">
                <Clock className="w-4 h-4 text-blue-600" />
                <span className="font-medium text-blue-800">{time}</span>
                <button
                  type="button"
                  onClick={() => removeTime(time)}
                  className="ml-auto p-1 text-red-600 hover:text-red-800"
                  disabled={watchedValues.time?.length === 1}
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
            <Button onClick={addTime} className="flex items-center gap-2">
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