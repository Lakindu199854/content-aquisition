import { isBackendApiError } from '@/lib/services/backend-api/error-response';
import { GenericError } from './generic-error';
import { ToasterError } from './toaster-error';

export function PrimeAGAppApiToastError(props: { error: unknown }) {
  if (!isBackendApiError(props.error)) {
    return <GenericError error={props.error} />;
  }

  return <ToasterError response={props.error.body} />;
}
