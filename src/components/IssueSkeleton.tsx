import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";

export function IssueSkeleton() {
  const rows = Array.from({ length: 5 });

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
        {rows.map((_, idx) => (
          <TableRow key={idx}>
            <TableCell>
              <Skeleton className="w-16 h-4" />
            </TableCell>
            <TableCell>
              <Skeleton className="w-48 h-4" />
            </TableCell>
            <TableCell>
              <Skeleton className="w-20 h-6" />
            </TableCell>
            <TableCell>
              <Skeleton className="w-12 h-4" />
            </TableCell>
            <TableCell>
              <Skeleton className="w-24 h-4" />
            </TableCell>
            <TableCell>
              <Skeleton className="w-24 h-4" />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
