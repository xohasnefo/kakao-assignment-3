import { NextResponse } from "next/server";

const FASTAPI_URL = `${process.env.BACKEND_URL}/todos`;

export async function PUT(request: Request, props: { params: Promise<{ todoId: string }> }) {
  const resolvedParams = await props.params;
  const id = resolvedParams.todoId;

  try {
    const body = await request.json();
    const res = await fetch(`${FASTAPI_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!res.ok) throw new Error("FastAPI 수정 에러");
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Todo 수정 실패" }, { status: 500 });
  }
}

export async function DELETE(request: Request, props: { params: Promise<{ todoId: string }> }) {
  const resolvedParams = await props.params;
  const id = resolvedParams.todoId;

  try {
    const res = await fetch(`${FASTAPI_URL}/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) throw new Error("FastAPI 삭제 에러");
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return NextResponse.json({ error: "Todo 삭제 실패" }, { status: 500 });
  }
}