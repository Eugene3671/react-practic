interface TaskItemProps {
  value: string;
  onChange: (value: string) => void;
}

export function TaskItem({ value, onChange }: TaskItemProps) {
  return (
    <input
      type="text"
      placeholder="Enter search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
