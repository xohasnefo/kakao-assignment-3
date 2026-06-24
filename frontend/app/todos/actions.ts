"use server";

const API_URL = `${process.env.BACKEND_URL}/todos`;

// 1. 전체 목록 조회
export async function getTodos() {
  const res = await fetch(API_URL, { cache: "no-store" });
  if (!res.ok) throw new Error("Todo 목록을 불러오는데 실패했습니다.");
  return res.json();
}

// 2. 단일 Todo 조회 (수정 페이지용)
export async function getTodo(id: string) {
  const res = await fetch(API_URL, { cache: "no-store" });
  if (!res.ok) throw new Error("Todo 목록을 불러오는데 실패했습니다.");
  
  const todos = await res.json();
  const todo = todos.find((t: any) => String(t.id) === id);
  
  if (!todo) throw new Error("해당 Todo를 찾을 수 없습니다.");
  return todo;
}