"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { UserInfo } from "@/components/UserInfo";
import { IssueFilters } from "@/components/IssueFilters";
import { IssueTable } from "@/components/IssueTable";
import { IssueSkeleton } from "@/components/IssueSkeleton";
import type { JiraIssue, JiraUser } from "@/types/jira";

export default function DashboardPage() {
  const [issues, setIssues] = useState<JiraIssue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState("");
  const [user, setUser] = useState<JiraUser | null>(null);

  useEffect(() => {
    const fetchUserAndIssues = async () => {
      try {
        setLoading(true);
        setError(null);

        const [userRes, issuesRes] = await Promise.all([
          fetch("/api/jira/me"),
          fetch("/api/jira/issues"),
        ]);

        if (!userRes.ok) {
          throw new Error("사용자 정보 조회 실패");
        }

        if (!issuesRes.ok) {
          throw new Error("이슈 조회 실패");
        }

        const userData = await userRes.json();
        const issuesData = await issuesRes.json();

        setUser(userData);
        setIssues(issuesData.issues || []);
      } catch (err) {
        const message = err instanceof Error ? err.message : "알 수 없는 오류";
        setError(message);
        setUser(null);
        setIssues([]);
      } finally {
        setLoading(false);
      }
    };

    fetchUserAndIssues();
  }, []);

  useEffect(() => {
    const fetchIssuesWithFilter = async () => {
      try {
        setLoading(true);
        setError(null);

        const url = new URL("/api/jira/issues", window.location.origin);
        if (statusFilter) {
          url.searchParams.append("status", statusFilter);
        }

        const res = await fetch(url.toString());

        if (!res.ok) {
          throw new Error("이슈 조회 실패");
        }

        const data = await res.json();
        setIssues(data.issues || []);
      } catch (err) {
        const message = err instanceof Error ? err.message : "알 수 없는 오류";
        setError(message);
        setIssues([]);
      } finally {
        setLoading(false);
      }
    };

    if (statusFilter !== "") {
      fetchIssuesWithFilter();
    }
  }, [statusFilter]);

  return (
    <main className="flex-1 bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-4">
          <h1 className="text-3xl font-bold">Jira Dashboard</h1>
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <UserInfo user={user} />
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <IssueFilters value={statusFilter} onChange={setStatusFilter} />
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          {error ? (
            <Card className="p-6 border-red-200 bg-red-50">
              <p className="text-red-700 font-medium">{error}</p>
            </Card>
          ) : loading ? (
            <div className="p-6">
              <IssueSkeleton />
            </div>
          ) : (
            <div className="p-6">
              <IssueTable issues={issues} />
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
