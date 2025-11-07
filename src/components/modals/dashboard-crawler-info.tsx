import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import {
  DailyScheduleResponse,
  MonthlyScheduleResponse,
  ScriptResponse,
  WeeklyScheduleResponse,
} from '@/lib/services/backend-api/operations/components/schemas';
import { Calendar, Clock, Edit3, ExternalLink, Globe, Pause, Play, Save, Settings, Trash2, X } from 'lucide-react';
import { useState } from 'react';

type ScheduleItem = DailyScheduleResponse | WeeklyScheduleResponse | MonthlyScheduleResponse;

interface DetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  item?: ScriptResponse | ScheduleItem;
  type: 'script' | 'schedule';
  mode?: 'view' | 'edit';
  onSave?: (data: any) => void;
  onDelete?: () => void;
}

function DetailsModal({ isOpen, onClose, item, type, mode = 'view', onSave, onDelete }: DetailsModalProps) {
  const [isEditing, setIsEditing] = useState(mode === 'edit');
  const [formData, setFormData] = useState<any>(item || {});

  

  if (!isOpen || !item) return null;

  const isScript = type === 'script';
  const isSchedule = type === 'schedule';

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'RUNNING':
      case 'ACTIVE':
        return 'bg-green-500 text-white';
      case 'STOPPED':
      case 'INACTIVE':
        return 'bg-red-500 text-white';
      case 'NEW':
      case 'PENDING':
        return 'bg-blue-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleSave = () => {
    if (onSave) {
      onSave(formData);
    }
    setIsEditing(false);
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
  };

  const renderScriptDetails = (script: ScriptResponse) => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="url">Script URL</Label>
          {isEditing ? (
            <Input
              id="url"
              value={(formData as any)?.url || script.url}
              onChange={(e) => handleInputChange('url', e.target.value)}
              placeholder="https://example.com"
            />
          ) : (
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm">{script.url}</span>
              <ExternalLink className="w-4 h-4 text-blue-500 cursor-pointer" />
            </div>
          )}
        </div>

        <div>
          <Label htmlFor="status">Status</Label>
          {isEditing ? (
            <Select
              value={(formData as any)?.status || script.status}
              onValueChange={(value) => handleInputChange('status', value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ACTIVE">Active</SelectItem>
                <SelectItem value="INACTIVE">Inactive</SelectItem>
                <SelectItem value="PENDING">Pending</SelectItem>
              </SelectContent>
            </Select>
          ) : (
            <Badge className={getStatusColor(script.status)}>{script.status}</Badge>
          )}
        </div>

        <div>
          <Label htmlFor="category">Category</Label>
          {isEditing ? (
            <Input
              id="category"
              value={(formData as any)?.category || script.category}
              onChange={(e) => handleInputChange('category', e.target.value)}
            />
          ) : (
            <p className="text-sm mt-1">{script.category}</p>
          )}
        </div>

        <div>
          <Label htmlFor="mainDomain">Main Domain</Label>
          {isEditing ? (
            <Input
              id="mainDomain"
              value={(formData as any)?.mainDomain || script.mainDomain}
              onChange={(e) => handleInputChange('mainDomain', e.target.value)}
            />
          ) : (
            <div className="flex items-center gap-2 mt-1">
              <Globe className="w-4 h-4 text-gray-500" />
              <span className="text-sm">{script.mainDomain}</span>
            </div>
          )}
        </div>

        <div>
          <Label htmlFor="countryName">Country</Label>
          {isEditing ? (
            <Input
              id="countryName"
              value={(formData as any)?.countryName || script.countryName}
              onChange={(e) => handleInputChange('countryName', e.target.value)}
            />
          ) : (
            <p className="text-sm mt-1">{script.countryName}</p>
          )}
        </div>

        <div>
          <Label htmlFor="targetScriptName">Target Script Name</Label>
          {isEditing ? (
            <Input
              id="targetScriptName"
              value={(formData as any)?.targetScriptName || script.targetScriptName}
              onChange={(e) => handleInputChange('targetScriptName', e.target.value)}
            />
          ) : (
            <p className="text-sm mt-1">{script.targetScriptName}</p>
          )}
        </div>
      </div>

      <div>
        <Label htmlFor="isScheduled">Scheduled</Label>
        {isEditing ? (
          <div className="flex items-center space-x-2 mt-1">
            <Switch
              id="isScheduled"
              checked={(formData as any)?.isScheduled ?? script.isScheduled}
              onCheckedChange={(checked) => handleInputChange('isScheduled', checked)}
            />
            <Label htmlFor="isScheduled">Enable scheduling</Label>
          </div>
        ) : (
          <Badge variant={script.isScheduled ? 'default' : 'secondary'}>
            {script.isScheduled ? 'Scheduled' : 'Not Scheduled'}
          </Badge>
        )}
      </div>

      <Separator />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
        <div>
          <strong>Created:</strong> {formatDate(script.createdAt)}
        </div>
        <div>
          <strong>Updated:</strong> {formatDate(script.updatedAt)}
        </div>
        <div>
          <strong>Last Updated By:</strong> {script.lastUpdatedBy}
        </div>
      </div>
    </div>
  );

  const renderScheduleDetails = (schedule: ScheduleItem) => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label>Schedule ID</Label>
          <p className="text-sm mt-1 font-mono">#{schedule.id.slice(-8)}</p>
        </div>

        <div>
          <Label>Status</Label>
          {isEditing ? (
            <Select
              value={(formData as any)?.status || schedule.status}
              onValueChange={(value) => handleInputChange('status', value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="RUNNING">Running</SelectItem>
                <SelectItem value="STOPPED">Stopped</SelectItem>
                <SelectItem value="NEW">New</SelectItem>
              </SelectContent>
            </Select>
          ) : (
            <Badge className={getStatusColor(schedule.status)}>{schedule.status}</Badge>
          )}
        </div>

        <div>
          <Label>Script ID</Label>
          <p className="text-sm mt-1 font-mono">#{schedule.scriptId.slice(-8)}</p>
        </div>

        <div>
          <Label>Recurrence</Label>
          <p className="text-sm mt-1">
            {typeof schedule.recurrence === 'string' ? schedule.recurrence : 'Not specified'}
          </p>
        </div>

        <div>
          <Label>Started From</Label>
          <p className="text-sm mt-1">{formatDate(schedule.startedFrom)}</p>
        </div>
      </div>

      <div>
        <Label>Execution Times</Label>
        {isEditing ? (
          <Textarea
            value={
              Array.isArray((formData as any)?.time) ? (formData as any).time.join(', ') : schedule.time.join(', ')
            }
            onChange={(e) => handleInputChange('time', e.target.value.split(', '))}
            placeholder="09:00, 15:00, 21:00"
          />
        ) : (
          <div className="flex flex-wrap gap-2 mt-1">
            {schedule.time.map((time: string, i: number) => (
              <Badge key={i} variant="outline">
                <Clock className="w-3 h-3 mr-1" />
                {time}
              </Badge>
            ))}
          </div>
        )}
      </div>

      {'daysOfWeek' in schedule && Array.isArray(schedule.daysOfWeek) && (
        <div>
          <Label>Days of Week</Label>
          <div className="flex flex-wrap gap-2 mt-1">
            {schedule.daysOfWeek.map((day: string, i: number) => (
              <Badge key={i} variant="secondary">
                {day}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {schedule.remark && (
        <div>
          <Label>Description</Label>
          {isEditing ? (
            <Textarea
              value={(formData as any)?.remark || schedule.remark}
              onChange={(e) => handleInputChange('remark', e.target.value)}
              placeholder="Add a description..."
            />
          ) : (
            <p className="text-sm mt-1">{schedule.remark}</p>
          )}
        </div>
      )}

      <Separator />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
        <div>
          <strong>Created:</strong> {formatDate(schedule.createdAt)}
        </div>
        <div>
          <strong>Updated:</strong> {formatDate(schedule.updatedAt)}
        </div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div
        className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-t-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {isScript ? <Settings className="text-2xl" /> : <Calendar className="text-2xl" />}
              <div>
                <h2 className="text-xl font-bold">{isScript ? 'Script Details' : 'Schedule Details'}</h2>
                <p className="text-blue-100 text-sm">{isEditing ? 'Edit mode' : 'View mode'}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {!isEditing && (
                <Button onClick={() => setIsEditing(true)} variant="secondary" size="sm">
                  <Edit3 className="w-4 h-4 mr-1" />
                  Edit
                </Button>
              )}
              <Button onClick={onClose} variant="ghost" size="sm" className="text-white hover:text-gray-200">
                <X className="text-xl" />
              </Button>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          <Tabs defaultValue="details" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="actions">Actions</TabsTrigger>
            </TabsList>

            <TabsContent value="details" className="mt-6">
              {isScript ? renderScriptDetails(item as ScriptResponse) : renderScheduleDetails(item as ScheduleItem)}
            </TabsContent>

            <TabsContent value="actions" className="mt-6">
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {isSchedule && (
                      <div className="flex gap-2">
                        <Button className="flex-1" variant="default">
                          <Play className="w-4 h-4 mr-2" />
                          Start Schedule
                        </Button>
                        <Button className="flex-1" variant="destructive">
                          <Pause className="w-4 h-4 mr-2" />
                          Stop Schedule
                        </Button>
                      </div>
                    )}

                    <Button variant="destructive" className="w-full" onClick={onDelete}>
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete {isScript ? 'Script' : 'Schedule'}
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Modal Footer */}
        {isEditing && (
          <div className="bg-gray-50 px-6 py-4 rounded-b-xl flex justify-end space-x-3">
            <Button onClick={() => setIsEditing(false)} variant="outline">
              Cancel
            </Button>
            <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 text-white">
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export default DetailsModal;
