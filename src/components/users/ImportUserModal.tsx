// src/components/users/ImportUserModal.tsx
'use client';

import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { apiClient } from '@/lib/api-client';
import { ExternalUser, User } from '@/types/platform';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Loader2, Plus } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

// Helper function to fetch external users
const getExternalUsers = async (): Promise<ExternalUser[]> => {
  const { data } = await apiClient.get('/external/users');
  return data;
};

// Helper function to import a user
const importUser = async (externalUserId: string): Promise<User> => {
  const { data } = await apiClient.post('/users', { externalUserId });
  return data;
};

interface ImportUserModalProps {
  // We pass in the users already in our app to disable buttons
  appUsers: User[];
}

export function ImportUserModal({ appUsers }: ImportUserModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();

  // Query to fetch the list of all external users
  const { data: externalUsers, isLoading } = useQuery({
    queryKey: ['externalUsers'],
    queryFn: getExternalUsers,
    enabled: isOpen, // Only fetch when the modal is open
  });

  // Mutation to handle the "import" action
  const mutation = useMutation({
    mutationFn: importUser,
    onSuccess: (newUser) => {
      toast.success(`User ${newUser.email} imported successfully!`);
      // When a user is imported, refetch the main app user list
      queryClient.invalidateQueries({ queryKey: ['appUsers'] });
    },
    onError: (error) => {
      toast.error('Failed to import user.');
      console.error(error);
    },
  });

  // Check if an external user has already been imported
  const isImported = (externalId: string) => {
    return appUsers.some((user) => user.external_id === externalId);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Import User
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Import Users</DialogTitle>
        </DialogHeader>
        <div className="max-h-[60vh] overflow-y-auto">
          {isLoading && (
            <div className="flex justify-center p-8">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          )}
          {!isLoading && externalUsers && (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {externalUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => mutation.mutate(user.id)}
                        disabled={isImported(user.id) || mutation.isPending}
                      >
                        {isImported(user.id)
                          ? 'Imported'
                          : 'Import'}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}