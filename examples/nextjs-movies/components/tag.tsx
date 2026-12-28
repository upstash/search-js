export default function KeyValue({
  label,
  value,
}: {
  label: string;
  value: number | string;
}) {
  return (
    <p className="rounded-md bg-neutral-100 px-2 py-0.5 dark:bg-neutral-800">
      {label}: <span>{value}</span>
    </p>
  );
}
