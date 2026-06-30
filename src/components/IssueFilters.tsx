import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface IssueFiltersProps {
  value: string;
  onChange: (value: string) => void;
}

export function IssueFilters({ value, onChange }: IssueFiltersProps) {
  const options = [
    { value: "", label: "전체" },
    { value: "To Do", label: "To Do" },
    { value: "In Progress", label: "In Progress" },
    { value: "Done", label: "Done" },
    { value: "In Review", label: "In Review" },
  ];

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="status-filter" className="text-sm font-medium">
        상태:
      </label>
      <Select value={value} onValueChange={(v) => v !== null && onChange(v)}>
        <SelectTrigger id="status-filter" className="w-40">
          <SelectValue placeholder="상태 선택" />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value || "all"} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
