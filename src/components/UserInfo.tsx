import type { JiraUser } from "@/types/jira";
import { Skeleton } from "@/components/ui/skeleton";

interface UserInfoProps {
  user: JiraUser | null;
}

export function UserInfo({ user }: UserInfoProps) {
  if (!user) {
    return (
      <div className="flex items-center gap-3">
        <Skeleton className="w-10 h-10 rounded-full" />
        <div className="space-y-1.5">
          <Skeleton className="w-24 h-4" />
          <Skeleton className="w-32 h-3" />
        </div>
      </div>
    );
  }

  const avatarUrl = user.avatarUrls["48x48"];

  return (
    <div className="flex items-center gap-3">
      {avatarUrl && (
        <img
          src={avatarUrl}
          alt={user.displayName}
          className="w-10 h-10 rounded-full"
        />
      )}
      <div>
        <p className="font-medium text-sm">{user.displayName}</p>
        <p className="text-xs text-gray-500">{user.emailAddress}</p>
      </div>
    </div>
  );
}
