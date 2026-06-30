import { NextResponse } from "next/server";
import { getMyself } from "@/lib/jira";

export async function GET() {
  try {
    const user = await getMyself();
    return NextResponse.json(user);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "알 수 없는 오류가 발생했습니다.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
