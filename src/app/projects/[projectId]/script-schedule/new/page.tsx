'use client';
import DailySchedulePage from '@/components/project/script-schedule/new/daily';
import MonthlySchedulePage from '@/components/project/script-schedule/new/monthly';
import NewScriptPage from '@/components/project/script-schedule/new/script';
import WeeklySchedulePage from '@/components/project/script-schedule/new/weekly';
import { Card } from '@/components/ui/card';
import { useCreateScriptScheduleApiV1ScriptStorePost } from '@/lib/services/backend-api/react-query/use-create-script-schedule-api-v1-script-store-post';
import { PrimeAGAppClient } from '@/lib/transports/http';
import { useParams } from 'next/navigation';
import { ReactNode, useState } from 'react';
import { toast } from 'sonner';

export default function NewScriptSchedulePage() {
  const params = useParams();
  const projectId = params.projectId;
  type ScheduleType = "daily" | "weekly" | "monthly";

  const [scheduleType, setScheduleType] = useState<ScheduleType>("daily");
  const [formData, setFormData] = useState<{ script?: any; schedule?: any }>({});

  // React Query mutation hook for API call
  const createScriptScheduleMutation = useCreateScriptScheduleApiV1ScriptStorePost(PrimeAGAppClient, {
    options: {
      onSuccess: (response: any) => {
        console.log('Script schedule created successfully:', response);
        toast.success('Script schedule created successfully!', {
          description: `Script ID: ${response.script_id}, Schedule ID: ${response.schedule_id}`,
          duration: 5000,
        });
        handleReset();
      },
      onError: (error: any) => {
        console.error('Error creating script schedule:', error);
        const errorMessage = error instanceof Error ? error.message : 'Failed to create script schedule. Please try again.';
        toast.error('Failed to create script schedule', {
          description: errorMessage,
          duration: 5000,
        });
      },
    },
  });

  // Get loading state from mutation
  const isSubmitting = createScriptScheduleMutation.isPending;

  // Check if form is ready for submission
  const isFormValid = formData.script && formData.schedule && 
    formData.script.scriptName && formData.script.scriptDescription && 
    formData.script.url && formData.script.scriptFileContent;

  const scheduleConfig: Record<ScheduleType, { title: string; component: ReactNode }> = {
    daily: { title: 'Add Daily Schedule', component: <DailySchedulePage onFormChange={(d: any) => setFormData(prev => ({ ...prev, schedule: d }))} /> },
    weekly: { title: 'Add Weekly Schedule', component: <WeeklySchedulePage onFormChange={(d: any) => setFormData(prev => ({ ...prev, schedule: d }))} /> },
    monthly: { title: 'Add Monthly Schedule', component: <MonthlySchedulePage onFormChange={(d: any) => setFormData(prev => ({ ...prev, schedule: d }))} /> }
  };

  const renderContent = () => scheduleConfig[scheduleType].component;

  const handleSubmit = async () => {
    try {
      // Validate form data
      if (!formData.script || !formData.schedule) {
        toast.error('Validation Error', {
          description: 'Please fill in both script configuration and schedule information.',
          duration: 5000,
        });
        return;
      }

      // Prepare API payload
      const apiPayload = {
        script: {
          project_id: Number(projectId), // Convert to number as required by API
          scriptName: formData.script.scriptName,
          scriptDescription: formData.script.scriptDescription,
          url: formData.script.url,
          scriptFileContent: formData.script.scriptFileContent, // base64 string
          targetScriptFile: {
            name: formData.script.targetScriptFile?.name || ''
          },
          scriptMetadata: {
            version: "1.0.0",
            author: "Development Team",
            description: "Main data processing script",
            requirements: ["python3", "requests", "beautifulsoup4"],
            entry_point: "main.py",
            configuration: {
              timeout: 30,
              retry_count: 3,
              output_format: "json"
            }
          }
        },
        schedule: formData.schedule
      };

      console.log('Submitting configuration...', apiPayload);

      // Call the mutation
      createScriptScheduleMutation.mutate({
        body: apiPayload
      });

    } catch (error) {
      console.error('Error preparing submission:', error);
      toast.error('Submission Error', {
        description: 'Failed to prepare the submission. Please try again.',
        duration: 5000,
      });
    }
  };

  const handleReset = () => {
    console.log('Resetting all fields...');
    setFormData({});
    setScheduleType('daily');
    // Note: Child components should implement their own reset logic via refs or callbacks
  };

  return (
    <div className="min-h-screen p-4 md:p-6">
      <div className="max-w-[1800px] mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">Create New Script Schedule</h1>
        </div>
        <Card className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-6">
            {/* Left Column - Script Configuration */}
            <div>
              <div className="mb-6">
                <h2 className="text-lg font-medium text-gray-800">Script Configuration</h2>
                <p className="text-sm text-gray-500 mt-1">Configure your script settings and upload file</p>
              </div>
              <div className="pr-4 lg:border-r border-gray-200">
                <NewScriptPage onFormChange={(d: any) => setFormData(prev => ({ ...prev, script: d }))} />
              </div>
            </div>

            {/* Right Column - Schedule Configuration */}
            <div>
              <div className="mb-6">
                <h2 className="text-lg font-medium text-gray-800">Schedule Configuration</h2>
                <p className="text-sm text-gray-500 mt-1">Set up your script execution schedule</p>
              </div>

              {/* Schedule Type Selection */}
              <div className="inline-flex rounded-md shadow-sm mb-6">
                <button
                  type="button"
                  className={`px-4 py-2 text-sm font-medium rounded-l-md border ${scheduleType === 'daily'
                      ? 'bg-blue-50 border-blue-600 text-blue-600'
                      : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                    }`}
                  onClick={() => setScheduleType('daily')}
                >
                  Daily
                </button>
                <button
                  type="button"
                  className={`px-4 py-2 text-sm font-medium border-t border-b ${scheduleType === 'weekly'
                      ? 'bg-blue-50 border-blue-600 text-blue-600'
                      : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                    }`}
                  onClick={() => setScheduleType('weekly')}
                >
                  Weekly
                </button>
                <button
                  type="button"
                  className={`px-4 py-2 text-sm font-medium rounded-r-md border ${scheduleType === 'monthly'
                      ? 'bg-blue-50 border-blue-600 text-blue-600'
                      : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                    }`}
                  onClick={() => setScheduleType('monthly')}
                >
                  Monthly
                </button>
              </div>

              {/* Schedule Content */}
              <div>
                {renderContent()}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            {!isFormValid && (
              <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-md">
                <p className="text-sm text-amber-700">
                  Please complete both script configuration and schedule setup before submitting.
                </p>
              </div>
            )}
            <div className="flex gap-4 justify-end">
              <button
                type="button"
                onClick={handleReset}
                disabled={isSubmitting}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Reset All
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting || !isFormValid}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isSubmitting && (
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                )}
                {isSubmitting ? 'Creating Script Schedule...' : 'Submit Configuration'}
              </button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
