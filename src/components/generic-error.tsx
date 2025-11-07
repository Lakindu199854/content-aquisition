export function GenericError(props: { error: Error | unknown }) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex flex-col">
        <p className="font-bold">Generic Error</p>
        <p>Something went wrong.</p>
        {props.error instanceof Error && <p>Message: {props.error.message}</p>}
      </div>
      <p>Please try again. If the issue persists, please contact support.</p>
    </div>
  );
}
