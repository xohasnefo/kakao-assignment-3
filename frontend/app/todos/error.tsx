"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-red-50 rounded-lg border border-red-200 text-center">
      <h2 className="text-xl font-bold text-red-700 mb-2">문제가 발생했습니다!</h2>
      <p className="text-gray-600 text-sm mb-4">{error.message || "알 수 없는 에러가 발생했습니다."}</p>
      <button
        onClick={() => reset()}
        className="px-4 py-2 bg-red-600 text-white text-sm rounded-md hover:bg-red-700 transition"
      >
        다시 시도하기
      </button>
    </div>
  );
}