interface LoaderProps {
  label?: string;
}

export default function Loader({ label = 'Загрузка...' }: LoaderProps) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="loader__spinner" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}