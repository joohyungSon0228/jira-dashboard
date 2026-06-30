import type { JiraIssue } from "@/types/jira";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { StatusBadge } from "@/components/StatusBadge";

interface IssueTableProps {
  issues: JiraIssue[];
}

export function IssueTable({ issues }: IssueTableProps) {
  if (issues.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">이슈가 없습니다</p>
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>이슈</TableHead>
          <TableHead>제목</TableHead>
          <TableHead>상태</TableHead>
          <TableHead>우선순위</TableHead>
          <TableHead>담당자</TableHead>
          <TableHead>업데이트</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {issues.map((issue) => {
          const assignee = issue.fields.assignee;
          const priority = issue.fields.priority;
          const updatedDate = new Date(issue.fields.updated);

          return (
            <TableRow key={issue.id}>
              <TableCell className="font-medium">
                <a
                  href={`https://jira.sinc.co.kr/browse/${issue.key}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  {issue.key}
                </a>
              </TableCell>
              <TableCell className="text-sm">{issue.fields.summary}</TableCell>
              <TableCell>
                <StatusBadge status={issue.fields.status} />
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  {priority?.iconUrl && (
                    <img
                      src={priority.iconUrl}
                      alt={priority.name}
                      className="w-4 h-4"
                    />
                  )}
                  <span className="text-sm">{priority?.name ?? "-"}</span>
                </div>
              </TableCell>
              <TableCell className="text-sm">
                {assignee ? assignee.displayName : "-"}
              </TableCell>
              <TableCell className="text-sm text-gray-600">
                {updatedDate.toLocaleDateString("ko-KR")}
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
