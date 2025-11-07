'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Clock } from 'lucide-react';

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
  urls?: string[]; // Added URLs field
}

interface ScheduleInfoModalProps {
  schedule: ScheduleItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ScheduleInfoModal({
  schedule,
  isOpen,
  onClose,
}: ScheduleInfoModalProps) {
  if (!schedule) return null;

  const getStatusColor = (status: ScheduleItem['status']) => {
    switch (status) {
      case 'RUNNING':
        return 'bg-green-500 text-white';
      case 'STOPPED':
        return 'bg-red-500 text-white';
      case 'NEW':
        return 'bg-blue-500 text-white';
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

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Schedule Details - {schedule.id}
            </DialogTitle>
          </div>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          <div>
            <p className="text-sm font-semibold text-gray-700 mb-2">Status</p>
            <Badge className={getStatusColor(schedule.status)}>
              {schedule.status}
            </Badge>
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-700 mb-2">
              Recurrence
            </p>
            <p className="text-sm text-gray-600">
              {getRecurrenceText(schedule)}
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-700 mb-2">
              Execution Times
            </p>
            <div className="flex flex-wrap gap-2">
              {schedule.time.map((time, i) => (
                <Badge key={i} variant="outline">
                  {time}
                </Badge>
              ))}
            </div>
          </div>

          

          {schedule.remark && (
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">
                Description
              </p>
              <p className="text-sm text-gray-600">{schedule.remark}</p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4 pt-2 border-t">
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-1">
                Created
              </p>
              <p className="text-sm text-gray-600">
                {formatDate(schedule.createdAt)}
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-1">
                Updated
              </p>
              <p className="text-sm text-gray-600">
                {formatDate(schedule.updatedAt)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-1">
                Script ID
              </p>
              <p className="text-sm text-gray-600">{schedule.scriptId}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-1">
                Started From
              </p>
              <p className="text-sm text-gray-600">{schedule.startedFrom}</p>
            </div>
          </div>
        </div>

        {schedule.urls && schedule.urls.length > 0 && (
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">
                URL List ({schedule.urls.length})
              </p>
              <div className="border rounded-md overflow-hidden">
                <div className="max-h-60 overflow-y-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 sticky top-0">
                      <tr>
                        <th className="px-4 py-2 text-left font-semibold text-gray-700 w-16">
                          #
                        </th>
                        <th className="px-4 py-2 text-left font-semibold text-gray-700">
                          URL
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {schedule.urls.map((url, i) => (
                        <tr key={i} className="hover:bg-gray-50">
                          <td className="px-4 py-2 text-gray-500">{i + 1}</td>
                          <td className="px-4 py-2">
                            <a
                              href={url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:text-blue-800 hover:underline break-all"
                            >
                              {url}
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

        <div className="flex justify-end mt-6">
          <Button onClick={onClose} variant="outline">
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}