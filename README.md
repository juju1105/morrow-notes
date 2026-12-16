# morrow — 개인 기록 관리 도구

아이디어, 업무 메모, 학습 내용을 정리하고 검색하는 React SPA입니다. 홈, 보관함, 메모 상세, 새 메모, 메모 수정, 이야기 페이지와 Not Found 라우트를 제공합니다.

## 로컬 실행

```bash
npm install
npm run dev
```

Supabase를 연결하지 않으면 브라우저 `localStorage` 기반 데모 데이터로 CRUD를 체험할 수 있습니다. 데이터는 해당 브라우저 안에 저장됩니다.

## Supabase 연결 (원격 CRUD)

1. Supabase 프로젝트를 만들고 SQL Editor에서 `supabase/schema.sql`을 실행합니다.
2. `.env.example`을 `.env`로 복사하고 프로젝트 URL과 anon key를 입력합니다.
3. `npm run dev`로 실행합니다. 배포할 때도 같은 두 환경 변수를 호스팅 대시보드에 등록해야 합니다.

테이블은 학습용으로 공개 읽기/쓰기 정책을 사용하며, SQL은 재실행해도 정책이 중복 생성되지 않도록 구성했습니다. 실서비스에서는 인증과 RLS 정책을 적용하세요. 브라우저에 넣는 키는 anon key만 사용하고 service role key는 절대 노출하지 마세요.

## 배포

프로덕션 사이트: https://morrow-notes-nine.vercel.app/

GitHub 저장소: https://github.com/juju1105/morrow-notes

Vercel 프로젝트는 GitHub `main` 브랜치에 연결되어 있습니다. `vercel.json`이 SPA 경로를 `index.html`로 연결합니다. Vercel의 Project Settings → Environment Variables에서 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`를 Production, Preview에 등록한 뒤 재배포하면 원격 CRUD가 동작합니다.

현재 Supabase 테이블은 학습용 공개 읽기/쓰기 정책을 사용합니다. 따라서 이 배포는 민감하거나 비공개인 개인 기록을 저장하는 용도로 사용하지 마세요. 실제 사용자 데이터를 다루려면 Supabase Auth와 사용자별 RLS 정책을 먼저 적용해야 합니다.

## 사용 기술

- React 18, Vite, React Router
- Supabase JS (환경변수 설정 시 원격 CRUD)
- Lucide React, CSS

## 화면과 상태 흐름

### 구조

- `src/pages`: 라우트별 화면
- `src/components`: 공통 레이아웃, 재사용 UI, 폼, 메모 카드, 전역 토스트
- `src/hooks`: `useItems` 목록 조회와 `useItem` 상세 조회
- `src/lib`: Supabase 클라이언트와 데이터 저장소 추상화

### 상태 흐름

- `/` 소개와 최근 메모, `/items` 검색·분류 목록
- `/items/new` 등록, `/items/:id` 상세, `/items/:id/edit` 수정, `/about`, `*` Not Found
- `useItems`와 `useItem`이 비동기 조회, 로딩, 에러 상태를 관리합니다. 원격 조회는 `useEffect`에서 시작하고, 완료 시 상태를 바꿔 화면을 다시 그립니다.
- 폼 입력은 `ItemForm`의 controlled state로 관리하고, 부모 페이지가 저장 성공 후 상세 화면으로 이동합니다.
- 검색어와 분류는 목록 페이지 로컬 상태, 토스트 알림은 `ToastProvider`의 전역 상태로 둡니다.
- 검색어와 분류 변경은 목록을 필터링하고, 폼 입력은 미리보기에 즉시 반영됩니다. 즐겨찾기와 CRUD 결과도 상태 및 화면에 반영됩니다.
- 공통 UI: Button, Brand, Header, Footer, Loading, ErrorState, EmptyState, ItemCard, ItemGrid, ItemForm, Toast 등
- `ToastProvider`가 성공/오류 알림을 전역 상태로 관리합니다.
