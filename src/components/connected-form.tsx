import { ButtonProps } from '@/components/ui/button';
import { SubmitButton } from '@/components/ui/form';
import { useFormContext } from 'react-hook-form';

export function ConnectedSubmitButton(props: ButtonProps) {
  const formContext = useFormContext();
  return <SubmitButton {...props} isLoading={formContext.formState.isSubmitting} />;
}
