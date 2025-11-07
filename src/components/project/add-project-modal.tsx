// src/components/projects/AddProjectModal.tsx
'use client';

import { useCreateProjectApiV1ProjectsPost } from '@/lib/services/backend-api/react-query/use-create-project-api-v1-projects-post';
import { PrimeAGAppClient } from '@/lib/transports/http';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { useFieldArray, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import * as z from 'zod';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Plus, Trash } from 'lucide-react';

// 1. Define the schema for a single meta_data row
const metaDataSchema = z.object({
  name: z.string().min(1, "Name is required"),
  label: z.string().min(1, "Label is required"),
  type: z.enum(['numerical', 'text', 'boolean', 'date', 'datetime', 'dropdown'], {
    required_error: "Type is required"
  }),
  description: z.string().optional(),
  options: z.array(z.string()).optional(),
});

// 2. Define the main project schema, including an array of meta_data
const projectSchema = z.object({
  name: z.string().min(3, 'Project name must be at least 3 characters'),
  description: z.string().optional(),
  project_code: z.string().min(1, 'Project code is required'),
  is_active: z.boolean().default(true),
  meta_data: z.array(metaDataSchema).min(1, 'At least one meta_data entry is required'),
});

interface AddProjectModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddProjectModal({ open, onOpenChange }: AddProjectModalProps) {
  const queryClient = useQueryClient();

  const form = useForm<z.infer<typeof projectSchema>>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      name: '',
      description: '',
      project_code: '',
      is_active: true,
      meta_data: [ // 3. Start with one default meta_data row
        { name: '', label: '', type: 'text', description: '', options: [] }
      ],
    },
  });

  // 4. Set up useFieldArray
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "meta_data",
  });

  // React Query mutation hook for API call
  const createProjectMutation = useCreateProjectApiV1ProjectsPost(PrimeAGAppClient, {
    options: {
      onSuccess: (response: any) => {
        console.log('Project created successfully:', response);
        toast.success('Project created successfully!', {
          description: `Project: ${response.name} (${response.project_code})`,
          duration: 5000,
        });
        queryClient.invalidateQueries({ queryKey: ['projects'] });
        onOpenChange(false);
        form.reset();
      },
      onError: (error: any) => {
        console.error('Error creating project:', error);
        const errorMessage = error instanceof Error ? error.message : 'Failed to create project. Please try again.';
        toast.error('Failed to create project', {
          description: errorMessage,
          duration: 5000,
        });
      },
    },
  });

  function onSubmit(values: z.infer<typeof projectSchema>) {
    console.log('Form Values:', values);
    
    // Call the mutation with the form values
    createProjectMutation.mutate({
      body: values
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Create New Project</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {/* --- Project Details --- */}
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project Name</FormLabel>
                  <FormControl><Input placeholder="Social media trend Tracker" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl><Textarea placeholder="e.g., Scraping social media trends..." {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="project_code"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project Code</FormLabel>
                  <FormControl><Input placeholder="e.g., ALPHA001" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="is_active"
              render={({ field }) => (
                <FormItem className="flex items-center space-x-2">
                  <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                  <FormLabel>Is Active</FormLabel>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Separator />
            
            {/* --- 5. Dynamic Meta Data Fields --- */}
            <h3 className="text-lg font-medium">Meta Data</h3>
            {fields.map((field, index) => (
              <div key={field.id} className="grid grid-cols-2 gap-4 border p-4 rounded-md relative">
                <FormField
                  control={form.control}
                  name={`meta_data.${index}.name`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl><Input placeholder="e.g., start_date" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name={`meta_data.${index}.label`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Label</FormLabel>
                      <FormControl><Input placeholder="e.g., Start Date" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name={`meta_data.${index}.type`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select a type" /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="numerical">Numerical</SelectItem>
                          <SelectItem value="text">Text</SelectItem>
                          <SelectItem value="boolean">Boolean</SelectItem>
                          <SelectItem value="date">Date</SelectItem>
                          <SelectItem value="datetime">DateTime</SelectItem>
                          <SelectItem value="dropdown">Dropdown</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name={`meta_data.${index}.description`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl><Input placeholder="e.g., Project start date" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="col-span-2">
                  <FormField
                    control={form.control}
                    name={`meta_data.${index}.options`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Options (for dropdown, comma-separated)</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="e.g., Active,Inactive,Pending" 
                            value={field.value?.join(',') || ''}
                            onChange={(e) => field.onChange(e.target.value.split(',').filter(Boolean))}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  className="absolute -top-3 -right-3 h-6 w-6"
                  onClick={() => remove(index)}
                  disabled={fields.length <= 1}
                >
                  <Trash className="h-4 w-4" />
                </Button>
              </div>
            ))}
            
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => append({ name: '', label: '', type: 'text', description: '', options: [] })}
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Meta Data Row
            </Button>
            
            {/* --- Form Footer --- */}
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit" disabled={createProjectMutation.isPending}>
                {createProjectMutation.isPending && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                Create Project
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}