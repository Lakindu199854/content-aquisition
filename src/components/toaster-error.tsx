import { BackendErrorDetailResponse } from '@/lib/services/backend-api/error-response';

export function ToasterError(props: { response: BackendErrorDetailResponse }) {
  if (typeof props.response.detail === 'string') {
    return <p>{props.response.detail}</p>;
  }

  return (
    <div className="flex flex-col gap-2">
      {props.response.detail.map((d, index) => {
        const fieldPath = d.loc
          .map((loc: string | number) => {
            if (typeof loc === 'number') {
              return loc + 1;
            }

            return loc.charAt(0).toUpperCase() + loc.replaceAll('_', ' ').slice(1);
          })
          .join(' ');

        return (
          <p key={index}>
            <span className="font-bold">{fieldPath}</span>: {d.msg}.
          </p>
        );
      })}
    </div>
  );
}
