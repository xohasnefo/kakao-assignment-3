"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function TodoRow({ todo }: { todo: any }) {
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm("정말 삭제하시겠습니까?")) return;

    // route.ts 프록시 API 호출
    const res = await fetch(`/api/todos/${todo.id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      router.refresh(); // 삭제 성공 시 화면 목록을 즉시 갱신
    } else {
      alert("삭제에 실패했습니다.");
    }
  };

  return (
    <li className="flex items-center justify-between p-3 border rounded-md hover:bg-gray-50 transition">
      <div className="flex items-center gap-3">
        <span className={`text-gray-800 ${todo.completed ? "line-through text-gray-400" : ""}`}>
          {todo.title}
        </span>
        {todo.completed && (
          <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded">완료</span>
        )}
      </div>
      <div className="flex gap-2">
        <Link href={`/todos/${todo.id}`} className="text-sm text-yellow-600 hover:underline">
          수정
        </Link>
        <button onClick={handleDelete} className="text-sm text-red-500 hover:underline">
          삭제
        </button>
      </div>
    </li>
  );
}