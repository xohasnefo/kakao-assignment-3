import Link from "next/link";
import { getTodos } from "./actions"; 
import TodoRow from "./TodoRow"; 

export default async function TodoListPage() {
  // 전체 Todo 목록 가져옴.
  const todos = await getTodos();

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Todo 리스트</h1>
        <Link
          href="/todos/new"
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium transition"
        >
          + 추가하기
        </Link>
      </div>

      {todos.length === 0 ? (
        <p className="text-center text-gray-500 py-10">등록된 할 일이 없습니다.</p>
      ) : (
        <ul className="space-y-3">
          {todos.map((todo: any) => (
            <TodoRow key={todo.id} todo={todo} />
          ))}
        </ul>
      )}
    </div>
  );
}