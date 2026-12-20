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

## 로그인과 비밀번호 보호 흐름

### 로그인할 때

1. [Login 페이지](src/pages/Login.jsx)의 이메일·비밀번호 입력은 controlled input이며, 제출 전 이메일 형식과 비밀번호 최소 길이를 검사합니다. `type="password"`는 화면에서 문자를 가릴 뿐, 그 자체가 암호화는 아닙니다.
2. 제출하면 [Auth Context](src/contexts/AuthContext.jsx)의 `signIn`이 `supabase.auth.signInWithPassword({ email, password })`를 호출합니다. 앱은 비밀번호를 자체 DB나 `localStorage`에 기록하지 않습니다.
3. 브라우저와 Supabase Auth 사이 요청은 HTTPS/TLS로 전송 중 보호됩니다. 비밀번호는 Supabase Auth가 검증하고, Supabase는 password-based 계정의 비밀번호를 bcrypt 해시로 저장합니다. 해시는 원래 비밀번호로 복호화하는 암호문이 아니므로, 로그인 때 입력값의 해시를 저장값과 검증하는 방식입니다. [Supabase password Auth 문서](https://supabase.com/docs/guides/auth/passwords)
4. 로그인 성공 시 Auth가 session을 반환합니다. session에는 API 요청에 쓰이는 짧은 수명의 access token(JWT)과 갱신용 refresh token이 들어갑니다. Supabase JS는 기본 설정에서 session을 브라우저 localStorage에 보관하고 만료 전 갱신합니다. [Supabase session 설명](https://supabase.com/docs/guides/auth/sessions), [JavaScript 클라이언트 기본 설정](https://supabase.com/docs/reference/javascript/auth)
5. `AuthProvider`는 최초 `getSession()` 결과와 `onAuthStateChange` 이벤트로 `user` 및 `loading` state를 갱신합니다. `ProtectedRoute`는 세션 확인 중 로딩 UI를, 로그인 전에는 `/login` 이동을, 로그인 후에는 요청한 화면을 보여줍니다.
6. 로그인한 뒤 기록 API를 호출하면 Supabase JS가 session token을 요청에 포함합니다. Postgres RLS가 토큰의 사용자 ID(`auth.uid()`)와 각 행의 `user_id`가 같은지 확인한 뒤 읽기·쓰기 작업을 허용합니다.

회원가입은 같은 입력 폼에서 `supabase.auth.signUp()`을 사용하며, 이메일 확인이 켜져 있으면 확인 메일을 보낸 후 확인된 계정으로 로그인합니다. 가입 확인 URL은 Auth의 Redirect URLs 허용 목록에 있어야 합니다. 이 앱은 Supabase가 비밀번호 해싱과 인증을 맡고, React는 폼 입력·요청 상태·세션에 따른 화면 전환을 담당합니다.

이 방식에서 비밀번호를 앱 코드가 먼저 별도 암호화해 보내지는 않습니다. 전송은 HTTPS/TLS, 저장 시 비밀번호 보호는 Supabase Auth의 bcrypt 해싱, 로그인 후 API 권한 확인은 JWT와 RLS가 각각 맡습니다. 브라우저 session 저장소는 별도 계층이므로, 이 SPA에서는 XSS를 막는 안전한 렌더링과 제3자 스크립트 관리도 중요합니다.

## 과제 개념을 쉬운 말로 보기

### 먼저 서비스 전체를 한 문장으로

사용자가 morrow에서 메모를 쓰고 버튼을 누르면, React가 화면 입력을 모아 Supabase에 저장 요청을 보냅니다. Supabase는 로그인한 사용자인지와 그 메모를 다룰 권한이 있는지 확인한 뒤 데이터베이스를 읽거나 바꾸고, React는 결과에 맞는 화면을 보여줍니다.

### 화면과 주소

| 용어 | 쉬운 뜻 | morrow에서의 예 |
| --- | --- | --- |
| SPA | 페이지를 이동할 때마다 HTML 문서 전체를 새로 받기보다, 한 앱 안에서 필요한 화면을 바꿔 보여주는 웹사이트 | 기록 목록에서 메모 상세로 이동해도 React 앱이 계속 동작 |
| 라우트(route) | 주소와 화면을 연결하는 규칙 | `/items`는 목록, `/items/new`는 작성 폼, `/items/123`은 ID가 `123`인 상세 화면 |
| 라우터 | 현재 URL을 읽고 해당 화면을 보여주는 도구 | React Router가 URL에 맞는 페이지 컴포넌트를 선택 |
| 페이지(page) | 하나의 라우트에서 보여주는 큰 화면 단위 | `Items`는 목록 페이지, `Edit`은 수정 페이지 |
| 컴포넌트(component) | 화면을 만드는 작은 UI 부품 또는 영역 | 헤더, 메모 카드, 작성 폼, 로딩 화면 |

주소가 `/items/:id`처럼 보일 때 `:id`는 값이 정해져 있지 않은 자리야. 실제로 `/items/123`에 들어가면 `123`을 읽어 그 메모를 가져와.

### 메모 기능과 서버 데이터

| 용어 | 쉬운 뜻 | morrow에서의 예 |
| --- | --- | --- |
| CRUD | 데이터를 다룰 때 자주 쓰는 네 가지 동작: Create(생성), Read(조회), Update(수정), Delete(삭제) | 작성, 목록·상세 보기, 편집, 삭제 |
| 프런트엔드 | 사용자가 보고 클릭하고 입력하는 쪽 | React로 만든 morrow 화면 |
| 백엔드 | 화면 뒤에서 인증, 권한 확인, 데이터 처리를 맡는 쪽 | 이 앱에서는 별도 서버 대신 Supabase가 담당 |
| 데이터베이스(DB) | 기록을 오래 보관하고 검색할 수 있는 저장소 | Supabase의 PostgreSQL 데이터베이스 |
| 테이블(table)과 행(row) | 표의 이름과 한 줄의 데이터 | `items` 테이블의 한 행이 메모 한 건 |
| API 요청/응답 | 앱이 서버에 일을 부탁하고 결과를 받는 약속된 통신 | `itemApi.create()`가 저장을 요청하고, 성공한 메모 데이터를 응답으로 받음 |
| 원격 데이터 | 현재 브라우저 밖의 서버에 있어 로그인 후 다른 기기에서도 가져올 수 있는 데이터 | Supabase `items` 테이블의 메모 |

**CRUD 흐름 예시:** 작성 폼에서 저장을 누르면 Create 요청이 가고, 서버가 저장한 메모를 응답하면 앱이 상세 라우트로 이동합니다. 목록 화면은 Read 요청으로 데이터를 가져옵니다. 수정 화면은 Update, 삭제 버튼은 Delete 요청을 보냅니다. 즐겨찾기도 메모 행의 `favorite` 값을 바꾸는 Update입니다.

### React에서 화면이 바뀌는 이유

| 용어 | 쉬운 뜻 | morrow에서의 예 |
| --- | --- | --- |
| state(상태) | 화면을 결정하는 현재 값. 바뀌면 그 값을 쓰는 화면을 다시 그릴 수 있음 | 검색어, 분류 선택, 폼 입력값, 로딩 여부, 로그인 사용자 |
| props | 부모 컴포넌트가 자식 컴포넌트에 건네는 값이나 실행할 동작 | 페이지가 `ItemForm`에 기존 메모와 저장 함수를 전달 |
| 이벤트 | 사용자나 서버 결과로 시작되는 동작 | 입력, 저장 버튼 클릭, 요청 성공·실패 |
| 렌더링 | 현재 props와 state를 바탕으로 화면을 그리는 과정 | 검색어 state가 바뀌면 필터된 목록을 다시 표시 |
| controlled input | 입력칸의 값이 React state와 연결된 입력 방식 | 제목을 입력하면 state와 오른쪽 미리보기가 함께 바뀜 |
| 유효성 검사 | 저장 요청 전에 입력이 필요한 조건을 만족하는지 확인 | 제목과 내용이 비어 있으면 오류를 보여주고 저장을 막음 |
| 커스텀 훅(hook) | state와 데이터 요청 같은 동작을 여러 화면에서 쓰도록 묶은 함수 | `useItems()`는 목록과 로딩·오류 상태, `useItem(id)`는 상세 요청을 담당 |
| Context | 여러 컴포넌트가 함께 써야 하는 값을 공통으로 제공하는 React 기능 | 로그인 사용자와 토스트 알림을 페이지마다 props로 길게 전달하지 않고 공유 |

Props는 보통 부모에서 자식으로 내려가고, 자식의 이벤트는 props로 받은 함수를 실행해 부모에 알려. 예를 들어 페이지가 폼에 저장 함수를 전달하고, 폼은 저장 클릭 때 그 함수를 호출해.

### 요청을 기다리고 결과를 보여주기

네트워크 요청은 즉시 끝난다고 보장할 수 없어서 앱은 결과를 기다리는 동안 상태를 나눠 보여줘.

- **로딩:** 아직 요청 중이므로 `Loading`을 보여줌
- **성공:** 받아온 메모를 목록이나 상세 화면에 보여줌
- **빈 상태:** 요청은 성공했지만 목록 데이터가 없을 때 `EmptyState`를 보여줌
- **오류:** 요청이 실패했을 때 `ErrorState`와 다시 시도 동작을 보여줌

`useEffect`는 React 화면과 바깥의 시스템을 연결할 때 써. 예를 들어 목록 화면이 처음 나타난 뒤 데이터를 요청하고, 상세 주소의 ID가 바뀌면 그 ID에 맞는 새 메모를 요청해. 목록이 비었는지, 아직 로딩 중인지, 요청이 실패했는지는 서로 다른 상황이라 화면도 각각 다르게 보여줘.

### 로그인과 권한은 서로 다른 일

- **인증(authentication):** “누구인지 확인”하는 일. 이메일과 비밀번호로 로그인하고, Supabase Auth가 세션을 만들어.
- **인가(authorization):** “이 사용자가 이 데이터를 다뤄도 되는지 확인”하는 일. Postgres RLS가 세션의 사용자 ID와 메모 행의 `user_id`를 비교해.
- **세션:** 로그인한 상태를 이어가기 위한 인증 정보. Supabase JS가 access token과 refresh token을 관리해.
- **TLS와 bcrypt:** TLS는 비밀번호 요청이 네트워크를 지나갈 때 보호하고, bcrypt는 서버가 저장할 비밀번호 검증값을 만드는 해시 방식이야. 화면의 `type="password"`는 글자를 가리는 기능일 뿐 암호화가 아니야.

이 앱에서 흐름을 나누면 로그인은 인증, RLS 정책은 인가야. 둘이 모두 통과해야 보호된 기록을 읽거나 바꿀 수 있어.

### 개발·배포 용어

| 용어 | 쉬운 뜻 | 이 프로젝트에서의 예 |
| --- | --- | --- |
| 환경 변수 | URL이나 키처럼 코드와 분리해 설정하는 값 | `.env`의 Supabase URL과 publishable key |
| 배포(deploy) | 개발자 컴퓨터 밖에서도 접속할 수 있도록 앱을 호스팅하는 일 | Vercel이 `main` 브랜치 코드를 빌드해 서비스 URL에 게시 |
| 빌드(build) | 소스 코드를 브라우저가 배포 환경에서 실행할 파일로 묶는 과정 | `npm run build`가 Vite 배포 파일을 생성 |
| `localStorage` | 현재 브라우저에 저장하는 간단한 로컬 저장소 | Supabase 설정이 없는 데모 모드의 메모 저장. 원격 DB와는 별개 |
| 메모이제이션 | 계산 결과나 함수를 재사용해 불필요한 계산을 줄이는 기법 | `useMemo`로 필터된 목록을 계산하고 `useCallback`으로 새로고침 함수를 유지 |

### 전체 연결 흐름

```mermaid
flowchart LR
  U[사용자 입력·클릭] --> R[라우트와 페이지 선택]
  R --> C[컴포넌트와 React state]
  C --> E[이벤트 핸들러]
  E --> A[Supabase API 요청]
  A --> Auth[Auth 세션 확인]
  Auth --> Policy[RLS: user_id 권한 확인]
  Policy --> DB[(items 테이블)]
  DB --> Result[응답: 성공·빈 결과·오류]
  Result --> State[state 갱신]
  State --> UI[화면 다시 렌더링]
```

## Supabase를 선택한 이유와 Firebase 비교

이 프로젝트의 핵심 데이터는 제목·내용·분류·즐겨찾기·작성 시각·소유자처럼 형태가 일정한 메모 한 종류입니다. 이를 `items` 테이블의 한 행으로 표현하는 편이 자연스러워 PostgreSQL 기반의 Supabase를 선택했습니다. SQL 스키마에서 필수값과 기본값을 명시하고, `user_id`에 현재 로그인 사용자를 연결할 수 있습니다. Supabase Auth와 Postgres가 한 프로젝트에 있어 React에서는 Supabase JS 클라이언트로 이메일 인증과 테이블 CRUD를 이어 붙이고, RLS 정책으로 같은 테이블에 사용자별 접근 제한을 적용했습니다. [Supabase RLS 문서](https://supabase.com/docs/guides/database/postgres/row-level-security)

Firebase를 선택했다면 Cloud Firestore의 컬렉션과 문서로 메모를 저장하고, Firebase Authentication과 Firestore Security Rules로 사용자를 구분했을 것입니다. 두 서비스 모두 이메일·비밀번호 회원가입과 로그인을 지원합니다. 이 구현에서는 Supabase의 `signUp`/`signInWithPassword`로 세션을 만든 뒤, 그 세션의 사용자 ID를 SQL RLS의 `auth.uid()`와 `user_id` 비교에 연결했습니다. Firebase에서는 `createUserWithEmailAndPassword`/`signInWithEmailAndPassword`를 호출하고, Firestore Rules에서 `request.auth.uid`와 문서 소유자 필드 또는 경로를 비교하는 구조가 됩니다. [Supabase password Auth](https://supabase.com/docs/guides/auth/passwords), [Firebase email/password Auth](https://firebase.google.com/docs/auth/web/password-auth), [Firebase 사용자별 Security Rules](https://firebase.google.com/docs/rules/rules-and-auth)

Firestore는 계층형 문서 구조와 실시간 리스너가 강점이라 데이터가 중첩되어 있거나 오프라인·실시간 동기화가 중심인 앱에 잘 맞습니다. 이 앱처럼 단일 목록형 데이터를 다루는 경우에도 충분히 구현할 수 있지만, 문서 경로와 `ownerId` 필드, Rules에 맞는 조회 조건을 함께 설계해야 합니다. Firestore 규칙은 결과를 필터링하는 기능이 아니라 쿼리 전체를 허용하거나 거부하므로, 쿼리 조건과 보안 규칙을 함께 맞춰야 합니다. [Firestore 데이터 모델](https://firebase.google.com/docs/firestore/data-model), [Firestore 쿼리와 보안 규칙](https://firebase.google.com/docs/firestore/security/rules-query)

| 비교 기준 | Supabase — 이 프로젝트에서 선택 | Firebase — 대안 |
| --- | --- | --- |
| 데이터 모델 | PostgreSQL 테이블과 행. `items` 스키마, `NOT NULL`, 기본값, UUID 소유자 컬럼을 SQL로 표현 | Firestore 컬렉션과 문서. 필드 구성이 유연하고 중첩 문서·하위 컬렉션을 구성할 수 있음 |
| 로그인 | Supabase Auth 이메일·비밀번호 세션을 `auth.uid()`로 RLS에 직접 연결 | Firebase Authentication UID를 Firestore Rules의 `request.auth.uid`로 문서 소유자와 비교 |
| 사용자별 접근 | SQL RLS 정책에서 `auth.uid() = user_id`를 조회·추가·수정·삭제별로 적용 | Firebase Authentication UID를 기준으로 Firestore Security Rules를 작성하고 쿼리도 규칙을 만족하도록 설계 |
| React 데이터 처리 | Supabase JS의 `from('items')` API로 목록과 단건 조회 및 CRUD 처리 | Firebase Web SDK의 컬렉션·문서 API와 query, snapshot listener 사용 |
| 이 앱에 맞았던 점 | 한 종류의 구조화된 데이터와 SQL 테이블, 사용자별 RLS 학습 흐름을 한 곳에서 확인 가능 | 실시간 변경 반영이나 오프라인 우선 사용이 핵심 요구가 아니어서 문서 구조의 장점을 충분히 쓰지 않음 |

### Supabase를 쓰며 어려웠던 점

1. **기존 행에 소유자 붙이기:** 공개 CRUD 시절의 행에는 `user_id`가 없었습니다. 바로 `NOT NULL`로 바꾸면 기존 행 때문에 마이그레이션이 실패합니다. 기존 계정이 하나일 때만 그 계정에 연결하고, 여러 계정이면 자동으로 소유자를 추측하지 않고 중단하도록 SQL 마이그레이션을 작성했습니다.
2. **권한과 RLS를 함께 맞추기:** RLS 정책만 추가해도 테이블 권한이 자동으로 해결되는 것은 아닙니다. 익명 역할의 권한을 회수하고 `authenticated`에 CRUD 권한을 준 다음, 각 작업별로 `using`과 `with check` 조건을 설정해야 했습니다. 정책이 잘못되면 데이터가 없는 것처럼 보이거나 요청 권한 오류가 생길 수 있어 SQL Editor에서 확인했습니다.
3. **인증과 배포 URL 연결:** 로그인 UI만 만들어서는 이메일 확인이 끝나지 않습니다. Supabase Auth의 Site URL과 Redirect URLs에 로컬·배포 주소를 등록해야 가입 확인 후 앱으로 돌아옵니다. 확인 메일 전송 설정은 데이터 CRUD와 별도이므로 SMTP 설정도 확인해야 했습니다. 이 프로젝트에서는 배포 URL과 로컬 URL을 허용 목록에 등록하고, 사용자별 테이블 정책을 실제 배포 환경에 적용했습니다.
4. **로그인 세션을 보호 라우트와 연결:** `/login` 폼의 입력 state만으로 접근을 허용하면 안 됩니다. 앱 시작 때 `getSession()`으로 실제 세션을 확인하고 `onAuthStateChange`를 구독해 로그인·로그아웃 변화를 Context에 반영했습니다. 그 확인이 끝나기 전에는 보호 라우트가 로딩 UI를 보여주고, 세션이 없을 때만 로그인으로 돌려보냅니다. Firebase를 썼다면 `onAuthStateChanged`로 현재 사용자를 확인하고 그 UID를 Security Rules와 연결하는 흐름이 필요합니다.

이 선택은 단일 CRUD 미션에서 데이터 구조와 접근 정책을 SQL로 보여주기 위한 결정입니다. 실시간·오프라인 동기화가 핵심인 제품이라면 Firebase를 선택하는 편이 더 적절할 수 있습니다.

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

프로덕션 사이트에서 로그인한 상태로 목록 조회, 새 기록 등록, 등록한 기록 상세 조회, 수정, 삭제까지 확인했습니다. 테스트 기록의 제목을 수정한 뒤 삭제했고, 성공 알림과 함께 목록으로 이동한 뒤 원래 기록만 남은 것을 확인했습니다. 등록과 수정은 Supabase 원격 `items` 테이블에 반영됐습니다.

| 단계 | 검증 결과 | 화면·코드 근거 |
| --- | --- | --- |
| 목록 | 배포 사이트 로그인 후 `/items`에서 원격 기록 조회 확인 | [목록 화면 예시](screenshots/items.png), [목록 요청](src/lib/items.js) |
| 등록 | 배포 사이트 폼 제출 성공, 새 상세 경로로 이동 확인 | [작성 폼 예시](screenshots/items-form.png), [저장 완료 예시](screenshots/item-detail2.png), [등록 요청](src/lib/items.js) |
| 상세 | 새 기록의 상세 라우트에서 원격 조회 확인 | [상세 화면 예시](screenshots/item-detail2.png), [상세 조회 훅](src/hooks/useItems.js) |
| 수정 | 배포에서 임시 테스트 기록의 제목 변경과 상세 갱신 확인 | [수정 폼](src/pages/Edit.jsx), [수정 요청](src/lib/items.js) |
| 삭제 | 삭제 확인 후 배포 데이터에서 삭제, 목록 복귀와 원래 기록 유지 확인 | [삭제 요청](src/lib/items.js), [사용자별 RLS 정책](supabase/schema.sql) |

현재 `screenshots/`의 이미지는 작성 전·작성 중·저장 후 UI 흐름 예시입니다. 실제 배포 CRUD는 위 표와 코드 근거를 따라 확인할 수 있고, 임시 테스트 데이터는 삭제해 정리했습니다.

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
