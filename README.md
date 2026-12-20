# morrow — 개인 기록 관리 도구

아이디어, 업무 메모, 학습 내용을 한곳에 저장하고 검색하는 React SPA입니다. Supabase Auth로 로그인하고, 사용자별로 분리된 기록을 원격에서 등록·조회·수정·삭제할 수 있습니다. 검색과 분류, 작성 폼의 실시간 미리보기를 제공합니다.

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
| `/login` | 회원가입 및 로그인 |
| `*` | Not Found |

## 기술 스택

- React 18, Vite, JavaScript
- React Router — SPA 라우팅
- Supabase JS — 이메일/비밀번호 인증 및 원격 데이터 CRUD
- React Context — 로그인 사용자와 전역 토스트 상태
- Lucide React, CSS

Supabase 환경 변수가 없으면 `localStorage` 데모 저장소를 사용합니다. 이 경우 데이터는 현재 브라우저에만 저장됩니다. Supabase 환경 변수를 설정하면 로그인과 원격 `items` 테이블을 사용합니다.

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

로그인/회원가입은 Supabase Auth 이메일·비밀번호 방식을 사용합니다. `/login`에서 계정을 만들고 로그인하면 홈과 메모 CRUD 경로가 보호됩니다. `supabase/schema.sql`은 `user_id`와 사용자별 RLS 정책을 설정하므로 각 계정은 자신의 기록만 조회·변경할 수 있습니다. 프로젝트 SQL Editor에서 이 스키마를 적용하고 Authentication의 Site URL 및 Redirect URLs를 설정하세요. 이 프로젝트에는 배포 주소와 `http://localhost:5173/**`가 등록되어 있습니다. 이메일 확인이 켜져 있으면 가입 확인 후 로그인할 수 있습니다.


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

`items` 테이블은 RLS를 활성화하고 로그인 사용자 본인의 `user_id`와 일치하는 행만 읽고 쓸 수 있게 했습니다. 새 기록은 Supabase의 `auth.uid()` 기본값으로 소유자를 설정합니다. 이전 행이 있을 때는 계정이 하나로 확인될 경우에만 해당 계정에 연결하고, 계정이 여러 개면 마이그레이션이 중단되도록 했습니다.

## 배포 CRUD 검증

프로덕션 사이트에서 로그인한 상태로 목록 조회, 새 기록 등록, 등록한 기록 상세 조회, 기존 테스트 기록 수정까지 확인했습니다. 등록과 수정 요청은 Supabase 원격 `items` 테이블에 반영되며, 등록 성공 뒤 상세 화면으로 이동하고 수정 성공 뒤 바뀐 제목이 상세 화면에 표시됩니다.

| 단계 | 검증 결과 | 화면·코드 근거 |
| --- | --- | --- |
| 목록 | 배포 사이트 로그인 후 `/items`에서 원격 기록 조회 확인 | [목록 화면 예시](screenshots/items.png), [목록 요청](src/lib/items.js) |
| 등록 | 배포 사이트 폼 제출 성공, 새 상세 경로로 이동 확인 | [작성 폼 예시](screenshots/items-form.png), [저장 완료 예시](screenshots/item-detail2.png), [등록 요청](src/lib/items.js) |
| 상세 | 새 기록의 상세 라우트에서 원격 조회 확인 | [상세 화면 예시](screenshots/item-detail2.png), [상세 조회 훅](src/hooks/useItems.js) |
| 수정 | 배포 사이트에서 임시 테스트 기록의 제목 변경과 상세 갱신 확인 | [수정 폼](src/pages/Edit.jsx), [수정 요청](src/lib/items.js) |
| 삭제 | 삭제 요청과 목록 이동은 구현되어 있음. 배포에서 삭제 완료 확인은 남아 있음 | [삭제 요청](src/lib/items.js), [사용자별 RLS 정책](supabase/schema.sql) |

현재 `screenshots/`에 있는 이미지는 UI 흐름 예시입니다. 실제 배포에서 등록·수정을 확인한 기록은 임시 검증 데이터이며, 삭제 확인 후 정리합니다. 삭제까지 마치면 최신 목록 화면 캡처를 추가해 전체 CRUD 검증을 완료합니다.

## 배포

- 프로덕션 사이트: [morrow-notes-nine.vercel.app](https://morrow-notes-nine.vercel.app/)
- GitHub 저장소: [juju1105/morrow-notes](https://github.com/juju1105/morrow-notes)
- 호스팅: Vercel, GitHub `main` 브랜치 연결

Vercel 프로젝트 환경 변수의 Production과 Preview 환경에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`를 등록합니다. GitHub `main`에 변경을 푸시하면 Vercel이 새 배포를 시작합니다. [`vercel.json`](vercel.json)은 SPA의 모든 경로를 `index.html`로 연결합니다.

## 학습 목표 설명 가이드

### 컴포넌트를 나눈 이유

컴포넌트는 화면을 역할과 재사용 단위로 나눠 변경 영향을 제한하고, 각 부분을 독립적으로 읽고 조합하기 위해 사용했습니다. `pages`는 라우트별 화면과 화면 흐름을 담당하고, `components`는 버튼·메모 카드·폼·로딩/에러/빈 상태처럼 여러 화면에서 반복되는 UI를 담당합니다. 예를 들어 `ItemGrid`와 `ItemCard`는 목록과 홈에서 같은 메모 표현을 공유합니다. 데이터 조회와 상태 흐름은 `hooks` 및 `lib`로 옮겨 화면 마크업과 분리했습니다.

### props와 state, 상태를 둔 위치

`props`는 부모가 자식에게 전달하는 입력이며 자식이 직접 소유하거나 임의로 바꾸지 않습니다. `state`는 컴포넌트가 관리하는 값으로, 바뀌면 해당 컴포넌트와 하위 UI가 다시 렌더링됩니다. 검색어와 분류는 목록 화면에, 폼 입력은 `ItemForm`에, 로딩·오류·조회한 기록은 `useItems`/`useItem` 훅에 두었습니다. 여러 화면에서 쓰는 로그인 사용자와 전역 알림은 각각 Auth Context와 Toast Context에 두었습니다. 부모는 이벤트 핸들러를 props로 전달하고 자식이 이벤트를 발생시키는 하향 데이터 전달 흐름을 사용합니다.

### useEffect와 데이터 요청

`useEffect`는 렌더링이 화면에 반영된 뒤 외부 시스템과 동기화할 때 사용합니다. 의존성 배열의 값이 바뀌면 다시 실행되고, 빈 배열이면 마운트 시 실행됩니다(개발 모드의 Strict Mode에서는 확인 목적으로 추가 실행될 수 있습니다). `useItems`는 마운트 후 `refresh`를 호출해 목록을 요청하고, `useItem(id)`는 `id`가 바뀔 때 해당 상세 데이터를 다시 요청합니다. 요청 시작 때 로딩을 켜고, 성공 때 데이터를 저장하며, 실패 때 오류를 저장하고, 완료 시 로딩을 끕니다. `AuthProvider`는 최초 세션 조회와 Supabase 인증 변경 구독을 연결하고 언마운트 때 구독을 정리합니다.

### 비동기 상태를 UI로 표현

각 조회 훅은 데이터와 함께 `loading` 및 `error`를 보관합니다. 페이지는 이 상태에 따라 공통 `Loading`, `ErrorState`, `EmptyState` 또는 실제 목록/상세를 렌더링합니다. 저장·수정·삭제는 요청 중 버튼을 비활성화하거나 진행 문구를 보여주고, 성공 시 상세/목록으로 이동하며 전역 토스트를 띄웁니다. 실패하면 폼 또는 토스트에 오류를 표시합니다. 빈 상태는 요청 성공 후 결과가 0개일 때만 표시합니다.

### 기능 하나의 흐름: 메모 등록

1. `/items/new` 라우트가 `NewItem` 페이지를 렌더링하며, 로그인하지 않았다면 `ProtectedRoute`가 `/login`으로 보냅니다.
2. `NewItem`이 공통 `ItemForm`을 배치하고, `onSubmit` 함수를 props로 전달합니다.
3. `ItemForm`의 controlled input은 입력 state를 갱신합니다. 값 변화가 미리보기와 유효성 메시지 렌더링으로 이어집니다.
4. 제출 이벤트에서 `NewItem`의 핸들러가 `itemApi.create`를 호출합니다. Supabase 요청은 현재 세션의 JWT를 사용하고, `user_id` 기본값과 RLS 정책이 소유자 범위를 적용합니다.
5. 성공하면 토스트 state와 URL이 바뀌고 상세 라우트가 렌더링됩니다. 실패하면 폼의 오류 UI가 갱신됩니다.

목록 검색/분류, 폼 입력/미리보기, 로딩/에러/빈 상태, 저장 후 이동/토스트가 각각 사용자 이벤트 또는 비동기 결과에서 React 렌더링으로 이어지는 지점입니다.

## 프로젝트 구조

```text
src/
  components/  공통 레이아웃, 상태 UI, 폼, 카드, 토스트
  contexts/    인증 사용자 전역 상태
  hooks/       목록 및 상세 데이터 조회 훅
  lib/         Supabase 클라이언트와 데이터 저장소
  pages/       라우트별 화면
  App.jsx      라우트와 공통 레이아웃
supabase/
  schema.sql   items 테이블과 과제용 정책
screenshots/   README 화면 캡처
```

`ItemForm`은 입력값을 컴포넌트 상태로 관리하고 미리보기에 표시합니다. 페이지 컴포넌트는 등록·수정 요청을 맡습니다. `useItems`와 `useItem`은 `useEffect`에서 비동기 조회를 시작하고, 로딩·에러·데이터 상태를 화면에 전달합니다. 검색어와 분류는 목록 페이지에서 관리하며, `ToastProvider`가 성공·실패 알림 상태를 공유합니다.
