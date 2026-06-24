import { NextResponse } from "next/server";

const FASTAPI_URL = `${process.env.BACKEND_URL}/todos`;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const res = await fetch(FASTAPI_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!res.ok) throw new Error("FastAPI 서버 에러");
    const data = await res.json();
    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Todo 생성 실패" }, { status: 500 });
  }
}