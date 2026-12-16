# morrow — 개인 기록 관리 도구

아이디어, 업무 메모, 학습 내용을 한곳에 저장하고 검색하는 React SPA입니다. 검색과 분류로 필요한 기록을 찾고, 작성 폼의 실시간 미리보기로 입력 내용을 확인할 수 있습니다. Supabase를 연결하면 브라우저를 바꿔도 데이터가 유지되는 원격 CRUD를 사용할 수 있습니다.

## 화면 미리보기

### 홈

서비스 소개와 주요 동작으로 이동하는 첫 화면입니다.

![morrow 홈 화면](screenshots/home.png)

### 기록 목록

검색어와 분류 필터로 저장된 기록을 찾습니다. 아래는 기록이 없을 때 표시되는 빈 상태입니다.

![검색과 분류가 있는 기록 목록 및 빈 상태](screenshots/items.png)

### 기록 작성 폼

제목과 내용을 입력하고 분류, 출처, 카드 색상을 설정합니다. 입력 내용은 오른쪽 미리보기에 즉시 반영됩니다.

![새 기록 입력 폼과 실시간 미리보기](screenshots/items-form.png)

### 작성 중인 기록

`item-detail.png`는 기록을 작성하고 있지만 아직 저장하지 않은 상태입니다. 입력 내용과 미리보기가 함께 보입니다.

![저장 전 기록 작성 상태](screenshots/item-detail.png)

### 저장 완료된 기록

`item-detail2.png`는 저장이 끝난 뒤 상세 화면에 표시된 같은 기록입니다. 이 화면에서 수정하거나 삭제할 수 있습니다.

![저장 완료된 기록 상세 화면](screenshots/item-detail2.png)

## 주요 기능

- **SPA 라우팅:** 페이지 이동과 상세 URL을 지원하고, 존재하지 않는 주소에는 Not Found 화면을 표시합니다.
- **기록 CRUD:** 기록 등록, 목록·상세 조회, 수정, 삭제를 할 수 있습니다.
- **검색과 분류:** 제목, 내용, 출처를 검색하고 업무·학습·아이디어·문장·기타 분류로 필터링합니다. `⌘ K` 또는 `Ctrl K`로 검색창에 포커스를 옮길 수 있습니다.
- **즐겨찾기:** 목록에서 기록을 즐겨찾기에 추가하거나 해제합니다.
- **폼 UX:** 제목과 내용의 필수 입력을 검사하고 필드별 오류, 저장 중 상태, 요청 실패 메시지를 보여줍니다.
- **비동기 UI:** 데이터 요청의 로딩·오류·빈 상태를 공통 UI로 표현하고 재시도할 수 있습니다.
- **입력 미리보기:** controlled form 상태를 사용해 입력과 동시에 카드 미리보기를 갱신합니다.
- **반응형 다크 UI:** 검정·회색 바탕에 파란색 강조를 사용합니다.

## 페이지 경로

| 경로 | 화면 |
| --- | --- |
| `/` | 홈과 최근 기록 |
| `/items` | 전체 기록, 검색, 분류 필터 |
| `/items/new` | 새 기록 작성 |
| `/items/:id` | 기록 상세 |
| `/items/:id/edit` | 기록 수정 |
| `/about` | 서비스 소개 |
| `*` | Not Found |

## 기술 스택

- React 18, Vite, JavaScript
- React Router — SPA 라우팅
- Supabase JS — 원격 데이터 조회와 CRUD
- Lucide React, CSS

Supabase 환경 변수가 없으면 `localStorage` 데모 저장소를 사용합니다. 이 경우 데이터는 현재 브라우저에만 저장됩니다. Supabase 환경 변수를 설정하면 원격 `items` 테이블을 사용합니다.

## 로컬 실행

Node.js와 npm이 준비된 환경에서 프로젝트 폴더로 이동해 실행합니다.

```bash
npm install
npm run dev
```

개발 서버 주소는 터미널에 표시됩니다. 프로덕션 빌드와 미리보기는 다음 명령을 사용합니다.

```bash
npm run build
npm run preview
```

## Supabase 연결

1. Supabase 프로젝트를 만들고 SQL Editor에서 [`supabase/schema.sql`](supabase/schema.sql)을 실행합니다.
2. 환경 변수 파일을 복사합니다.

   ```bash
   cp .env.example .env
   ```

3. `.env`에 프로젝트 URL과 publishable key를 입력합니다.

   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-publishable-key
   ```

4. 개발 서버를 다시 시작합니다. 설정이 정상적이면 기록 CRUD가 Supabase 원격 테이블에서 동작합니다.

`.env`와 실제 키는 저장소에 커밋하지 마세요. `.gitignore`가 환경 변수 파일을 제외하며, 브라우저용 publishable key만 사용해야 합니다. `service_role`/secret key는 프런트엔드에 넣지 마세요.

### 데이터 접근 범위

현재 `items` 테이블은 과제 시연을 위해 인증 없이 공개 읽기·쓰기 정책을 사용합니다. 배포 사이트를 방문할 수 있는 사람은 기록을 조회·추가·수정·삭제할 수 있습니다. 이 설정은 과제용이며 비공개 개인 기록이나 민감한 정보를 저장하는 용도로 쓰지 마세요. 실제 사용자 데이터를 다루기 전에는 Supabase Auth와 사용자별 RLS 정책을 적용해야 합니다.

## 배포

- 프로덕션 사이트: [morrow-notes-nine.vercel.app](https://morrow-notes-nine.vercel.app/)
- GitHub 저장소: [juju1105/morrow-notes](https://github.com/juju1105/morrow-notes)
- 호스팅: Vercel, GitHub `main` 브랜치 연결

Vercel 프로젝트 환경 변수의 Production과 Preview 환경에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`를 등록합니다. GitHub `main`에 변경을 푸시하면 Vercel이 새 배포를 시작합니다. [`vercel.json`](vercel.json)은 SPA의 모든 경로를 `index.html`로 연결합니다.

## 프로젝트 구조

```text
src/
  components/  공통 레이아웃, 상태 UI, 폼, 카드, 토스트
  hooks/       목록 및 상세 데이터 조회 훅
  lib/         Supabase 클라이언트와 데이터 저장소
  pages/       라우트별 화면
  App.jsx      라우트와 공통 레이아웃
supabase/
  schema.sql   items 테이블과 과제용 정책
screenshots/   README 화면 캡처
```

`ItemForm`은 입력값을 컴포넌트 상태로 관리하고 미리보기에 표시합니다. 페이지 컴포넌트는 등록·수정 요청을 맡습니다. `useItems`와 `useItem`은 `useEffect`에서 비동기 조회를 시작하고, 로딩·에러·데이터 상태를 화면에 전달합니다. 검색어와 분류는 목록 페이지에서 관리하며, `ToastProvider`가 성공·실패 알림 상태를 공유합니다.
