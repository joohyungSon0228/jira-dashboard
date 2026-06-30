import type { JiraStatus } from "@/types/jira";
import { Badge } from "@/components/ui/badge";

interface StatusBadgeProps {
  status: JiraStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const key = status.statusCategory.key;

  let variant: "default" | "secondary" | "destructive" | "outline" = "default";

  if (key === "new") {
    variant = "secondary";
  } else if (key === "indeterminate") {
    variant = "default";
  } else if (key === "done") {
    variant = "default";
  } else {
    variant = "outline";
  }

  const bgClassName =
    key === "new"
      ? "bg-gray-200 text-gray-800"
      : key === "indeterminate"
        ? "bg-blue-200 text-blue-800"
        : key === "done"
          ? "bg-green-200 text-green-800"
          : "bg-yellow-200 text-yellow-800";

  return (
    <Badge variant={variant} className={bgClassName}>
      {status.name}
    </Badge>
  );
}
