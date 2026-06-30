import { NextRequest, NextResponse } from "next/server";
import { getMyIssues } from "@/lib/jira";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;

    const status = searchParams.get("status") ?? undefined;
    const maxResultsParam = searchParams.get("maxResults");
    const startAtParam = searchParams.get("startAt");

    const maxResults = maxResultsParam ? parseInt(maxResultsParam, 10) : undefined;
    const startAt = startAtParam ? parseInt(startAtParam, 10) : undefined;

    const result = await getMyIssues({ status, maxResults, startAt });

    return NextResponse.json(result);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "알 수 없는 오류가 발생했습니다.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
