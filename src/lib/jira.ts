import type { JiraIssue, JiraSearchResult, JiraUser } from "@/types/jira";

function createJiraClient() {
  const baseUrl = process.env.JIRA_BASE_URL;
  const pat = process.env.JIRA_PAT;

  if (!baseUrl) {
    throw new Error("JIRA_BASE_URL 환경변수가 설정되지 않았습니다.");
  }
  if (!pat) {
    throw new Error("JIRA_PAT 환경변수가 설정되지 않았습니다.");
  }

  const headers: Record<string, string> = {
    Authorization: `Bearer ${pat}`,
    "Content-Type": "application/json",
    Accept: "application/json",
  };

  async function request<T>(path: string, init?: RequestInit): Promise<T> {
    const url = `${baseUrl}/rest/api/2${path}`;
    const response = await fetch(url, {
      ...init,
      headers: {
        ...headers,
        ...init?.headers,
      },
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "알 수 없는 오류");
      throw new Error(
        `Jira API 오류 [${response.status} ${response.statusText}]: ${errorText}`
      );
    }

    return response.json() as Promise<T>;
  }

  return { request };
}

export interface GetMyIssuesOptions {
  maxResults?: number;
  startAt?: number;
  status?: string;
}

export async function getMyIssues(
  options: GetMyIssuesOptions = {}
): Promise<JiraSearchResult> {
  const { maxResults = 50, startAt = 0, status } = options;

  let jql = "assignee = currentUser() ORDER BY updated DESC";
  if (status) {
    jql = `assignee = currentUser() AND status = "${status}" ORDER BY updated DESC`;
  }

  const fields = [
    "summary",
    "status",
    "priority",
    "assignee",
    "reporter",
    "created",
    "updated",
    "issuetype",
    "project",
  ].join(",");

  const params = new URLSearchParams({
    jql,
    maxResults: String(maxResults),
    startAt: String(startAt),
    fields,
  });

  const client = createJiraClient();
  return client.request<JiraSearchResult>(`/search?${params.toString()}`);
}

export async function getMyself(): Promise<JiraUser> {
  const client = createJiraClient();
  return client.request<JiraUser>("/myself");
}

export type { JiraIssue, JiraSearchResult, JiraUser };
