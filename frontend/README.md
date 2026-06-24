# Todo List Application (Next.js + FastAPI)

Next.js(App Router)와 FastAPI를 활용하여 구현한 웹 기반 할 일 관리(Todo) 애플리케이션입니다. 
Next.js의 Server Actions와 API Routes를 분리하여 BFF(Backend For Frontend) 아키텍처 패턴을 적용했습니다.

## 🛠 기술 스택 (Tech Stack)

### Frontend
* **Framework:** Next.js 15 (App Router)
* **Language:** TypeScript
* **Styling:** Tailwind CSS

### Backend
* **Framework:** FastAPI
* **Language:** Python
* **Database:** SQLite
* **ORM:** SQLAlchemy

---

## 📌 주요 기능 (Features)

* **할 일 조회 (GET):** Next.js Server Actions를 활용한 서버 사이드 데이터 패칭
* **할 일 추가 (POST):** Next.js API Routes를 프록시로 경유하여 백엔드에 데이터 전송
* **할 일 수정 (PUT):** 동적 라우팅(`[todoId]`)을 이용한 수정 페이지 연동 및 상태 업데이트
* **할 일 삭제 (DELETE):** 클라이언트 컴포넌트에서 API Routes를 호출하여 데이터 삭제 및 화면 즉시 갱신
* **보안 및 환경 설정:** `.env.local`을 이용한 프론트엔드/백엔드 환경변수 분리 (CORS 및 하드코딩 방지)

---

## 📂 프로젝트 구조 (Project Structure)

```text
├── backend/
│   ├── main.py              # FastAPI 서버 엔드포인트 및 DB 모델 설정
│   ├── todos.db             # SQLite 데이터베이스 파일
│   ├── .env.local           # 백엔드 환경변수 (DATABASE_URL)
│   └── requirements.txt     # 파이썬 패키지 의존성
│
└── frontend/
    ├── app/
    │   ├── api/todos/       # 클라이언트 프록시용 API Routes (route.ts)
    │   └── todos/           # UI 화면 및 Server Actions (조회 기능 전담)
    ├── .env.local           # 프론트엔드 환경변수 (BACKEND_URL)
    └── package.json         # Node.js 패키지 의존성