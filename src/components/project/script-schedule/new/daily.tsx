'use client';
import { Button } from '@/components/ui/button';
import { useCreateDailyScheduleV1ScheduleDailyPost } from '@/lib/services/backend-api/react-query';
import { PrimeAGAppClient } from '@/lib/transports/http';
import { Clock, Plus, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';


interface ScheduleData {
  startedFrom: string;
  enabled: boolean;
  timezone: string;
  recurrence: 'daily' | 'weekly' | 'monthly' | 'once';
  time: string[];
  remark: string;
}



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

export default function DailySchedulePage({ onFormChange }: { onFormChange?: (data: any) => void }) {
  const [newTime, setNewTime] = useState<string>("12:00");

  const defaultValues: ScheduleData = {
    startedFrom: new Date().toISOString().slice(0, 16),
    enabled: true,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    recurrence: "daily",
    time: ["09:00"],
    remark: ""
  };

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors }
  } = useForm<ScheduleData>({
    defaultValues,
    mode: 'onChange'
  });

  const watchedTime = watch('time');
  // subscribe to all form values
  const watchedValues = useWatch({ control });

  useEffect(() => {
    if (onFormChange) onFormChange(watchedValues);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(watchedValues)]);

  // Setup the mutation hook
  const createScheduleMutation = useCreateDailyScheduleV1ScheduleDailyPost(PrimeAGAppClient, {
    options: {
      onSuccess: (data) => {
        alert('Schedule created successfully!');
        console.log('Schedule created:', data);
        // Optionally reset form or redirect
        resetForm();
      },
      onError: (error) => {
        console.error('Failed to create schedule:', error);
        alert('Failed to create schedule');
      },
    },
  });

  const addTime = () => {
    if (newTime && !watchedTime.includes(newTime)) {
      const updatedTimes = [...watchedTime, newTime].sort();
      setValue('time', updatedTimes);
      setNewTime("12:00");
    }
  };

  const removeTime = (timeToRemove: string) => {
    if (watchedTime.length > 1) {
      const updatedTimes = watchedTime.filter(time => time !== timeToRemove);
      setValue('time', updatedTimes);
    }
  };

  const onSubmit = async (data: ScheduleData) => {
    try {
      const submitData = {
        ...data,
        startedFrom: new Date(data.startedFrom).toISOString()
      };

      console.log('Submitting schedule:', JSON.stringify(submitData, null, 2));
      
      // Use the mutation to submit data
      createScheduleMutation.mutate({
        body: submitData
      });
    } catch (error) {
      console.error('Submission error:', error);
    }
  };

  const resetForm = () => {
    reset(defaultValues);
    setNewTime("12:00");
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">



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
                  className="ml-auto p-1 text-red-600 hover:text-red-800 disabled:opacity-50"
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

      </form>
    </div>
  );
}