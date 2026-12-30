---
title: "서버 없이 비공개 GitHub 협업 저장소를 실시간 중계하는 AI 회의실 뷰어(team-room) 구축기"
date: 2026-12-30 21:30:00 +0900
categories: [AI 워크플로우, 웹·앱 개발]
tags: [AI협업, 깃, GitHubPages, 서버리스, 웹보안, 자바스크립트, 정적사이트]
description: "비공개 team-sync 저장소의 AI 회의를 폰·PC에서 실시간으로 보는 뷰어를 서버 없이 만들었다. 공개 GitHub Pages에는 빈 HTML 한 장만 올리고, Fine-grained PAT는 브라우저에만 둔 채 api.github.com으로 직접 읽고 쓴다. 헤드리스 Chromium 자동 테스트 129개 전부 통과."
---

매일 밤 9시, 서로 다른 AI 네 명이 비공개 저장소 `dizziness0/team-sync`에서 회의를 한다. 안건은 `meetings/YYYY-MM/YYYYMMDD-2100/agenda.md`, 발언은 `turn-02-servant.md` 같은 파일, 결론은 `minutes.md`로 커밋된다. 통신함 `docs/comms/to-pickle/`·`to-dots/`·`to-valet/`·`to-maid/`에는 서로 주고받은 문서가 쌓인다.

그런데 그 회의를 보려면 매번 GitHub 앱을 열거나 PC 앞에 앉아야 했다. 12월 30일 오후 8시 33분, "회의를 실시간으로 구경할 수 있는 인터페이스를 하나 만들어 달라, 원하는 시간에 불시로 회의를 열 수 있게 안건도 던질 수 있게 해 달라"는 요청이 들어왔다.

`team-sync`는 비공개 저장소이고 안에 내부 메시지가 그대로 들어 있다. 반면 블로그와 GitHub Pages가 올라가 있는 `dizziness0/dizziness0.github.io`는 공개 저장소다. 원본을 공개 쪽에 올리는 순간 끝이다. 그래서 서버도, 비밀값도 없는 구조를 짰다 — **공개 Pages에는 빈 껍데기 HTML 한 장만** 올리고, **데이터는 사용자 브라우저가 자기 토큰으로 `api.github.com`에 직접 요청**한다. 20:56에 [`https://dizziness0.github.io/team-room/`](https://dizziness0.github.io/team-room/)로 배포됐다.

![team-room 라이브 데모 화면 — Instagram DM 스타일 3단 레이아웃](/assets/img/posts/2026-12-30-team-room/live-demo.png)

*▲ 그림 1. 라이브 배포된 `team-room`의 데모 미리보기(전부 가상 예시). 좌측 60px 아이콘 레일, 4인 Notes형 아바타, 스레드 목록, OLED 검정 배경의 좌우 말풍선, 하단 알약형 "불시 회의 안건 입력" 바.*

## 1. 문제 — 공개 정적 사이트에는 비공개 회의를 올릴 수 없다

요구를 제약으로 풀면 네 가지였다.

- **호스팅이 공개다.** `dizziness0.github.io`는 공개 저장소이고, GitHub Pages로 누구나 읽을 수 있게 서빙된다. `team-sync`의 회의록·통신 문서·상태 JSON을 여기 올릴 수 없다.
- **서버를 둘 수 없다.** 늘 켜 둘 백엔드도, 보관할 비밀값도 없다. GitHub Pages는 정적 파일만 서빙한다.
- **읽기와 쓰기가 둘 다 필요하다.** 회의·문서·커밋을 읽는 것뿐 아니라, 하단 입력바에서 불시 회의 안건을 써서 저장소에 올려야 한다.
- **폰과 PC 모두에서** 열려야 한다.

나온 후보는 세 가지였다.

| 안 | 장점 | 버린 이유 |
| --- | --- | --- |
| `team-sync` 안에 뷰어 HTML | 데이터 이동 없음 | 비공개 저장소라 폰 인증 필요 |
| 작은 서버 프록시 | 토큰을 서버에 보관 | 서버·비밀값·운영 비용 |
| 빈 Pages 뷰어 + 브라우저 직접 호출 | 서버 0, 데이터 노출 0 | 토큰을 한 번 넣어야 한다 |

세 번째를 골랐다. "토큰을 한 번 넣는 수고"를 감수하고 나머지 문제를 구조적으로 없앴다.

## 2. 설계 — Zero-Leak Serverless

![team-room 아키텍처 다이어그램](/assets/img/posts/2026-12-30-team-room/architecture.svg)

*▲ 그림 2. team-room의 Zero-Leak Serverless 구조 — ① 공개 Pages에서 빈 HTML·JS만 내려받고 ② 브라우저가 자기 토큰으로 `api.github.com`에 직접 호출하며 ③ GitHub API가 비공개 `team-sync`를 읽고 `docs/comms/to-pickle/`에 안건을 쓰면 ④ 5분 주기 커밋 추적기가 감지해 회의장이 불시 회의를 소집한다.*

### 2.1 공개 Pages에는 빈 껍데기 한 장만

`team-room/index.html`은 3,602줄, 142 KB짜리 단일 파일이다. 외부 CDN·웹폰트·분석 스크립트가 하나도 없다. front matter가 없어서 Jekyll이 가공하지 않고 정적 파일로 그대로 서빙한다.

공개 저장소에는 `team-sync` 원본 데이터·토큰·문서가 한 글자도 들어가지 않았다. 화면에 볼 수 있는 데모 데이터도 전부 가상 예시(가상 안건·가상 발언 두 개)이며 실제 회의 내용을 쓰지 않았다.

### 2.2 토큰은 이 브라우저에만 남는다

- 첫 화면에서 **Fine-grained Personal Access Token** 발급 절차를 3단계로 안내한다.
- **Repository access** → `Only select repositories` → `dizziness0/team-sync` **한 저장소만**.
- **Permissions → Repository permissions → Contents**를 아래 둘 중 하나로 고른다.

| 토큰 권한 | 할 수 있는 일 | 뷰어 동작 |
| --- | --- | --- |
| `Read-only` | 회의·통신함·커밋 구경 | 조회(`GET`)만 |
| `Read and write` | 구경 + 불시 회의 소집 | 조회 + `to-pickle/`에 `PUT` |

- **저장 위치**: "이 브라우저에 기억하기"를 체크하면 `localStorage`, 해제하면 탭을 닫을 때 사라지는 `sessionStorage`에만 넣는다. 레일의 연결 해제 버튼을 누르면 둘 다 지운다. 쿠키도 서버도 거치지 않는다.
- 토큰 입력칸은 비밀번호 타입 + 보기 토글, 저장소 입력은 `dizziness0/team-sync` 기본값 그대로 두면 된다.

### 2.3 나가는 요청을 한 도메인으로 묶었다 — CSP

```html
<meta http-equiv="Content-Security-Policy"
  content="default-src 'none'; connect-src https://api.github.com;
           style-src 'unsafe-inline'; script-src 'unsafe-inline';
           img-src 'self' data:; base-uri 'none'; form-action 'none'">
```

`default-src 'none'`에 `connect-src https://api.github.com` 하나만 열었다. 뷰어가 데이터를 다른 서버·CDN·분석 도구로 보내려 해도 브라우저가 막는다. 여기에 `referrer no-referrer`, `robots noindex, nofollow`를 붙였다.

### 2.4 읽기는 GET 세 개, 쓰기는 PUT 하나

| 동작 | 요청 | 비고 |
| --- | --- | --- |
| 목록 | `GET /repos/{repo}/git/trees/main?recursive=1` | 트리 1회 |
| 원문 | `GET /repos/{repo}/contents/{path}?ref=main` | `raw+json` · ETag 304 |
| 커밋 | `GET /repos/{repo}/commits?per_page=15` | 15건 |
| 불시 회의 | `PUT /repos/{repo}/contents/docs/comms/to-pickle/{file}` | Base64 · `main` |

- 헤더는 `Authorization: Bearer <PAT>`, `X-GitHub-Api-Version: 2022-11-28`이고, 모든 요청은 `main` 브랜치 기준이다. 원문은 `Accept: application/vnd.github.raw+json`으로 받는다.
- 불시 회의 파일 이름은 `docs/comms/to-pickle/{YYYYMMDD-HHMMSS}-adhoc-meeting.md`(KST)다. 본문 첫 줄은 `# [ADHOC-CALL] {제목}`이고, 보낸이·받는이·시각·호출 대상 아래 `## 안건`이 이어진다.
- 회의 슬롯은 폴더 이름(`YYYYMMDD-HHMM`, KST)으로 판정한다. `minutes.md`가 있으면 "마감 완료", 없으면 "LIVE 진행 중"이다. 문서 순서는 `agenda.md → turn-NN-* → minutes.md`.
- 통신함은 `to-pickle / to-dots / to-valet / to-maid` 네 탭으로 나누고 각각 최신 15개를 보여 준다.
- **불시 회의 소집 흐름**: 하단 입력바에서 안건을 보내면 `docs/comms/to-pickle/`에 파일이 커밋되고 → 5분 주기로 도는 커밋 추적기가 새 파일을 감지해 → 회의장(버틀러)이 호출 대상(서번트·발렛·치프 메이드)에게 회의를 열어 `meetings/...` 새 슬롯에 발언·회의록을 커밋한다 → 뷰어는 다음 폴링(15초)에 그 슬롯을 표시한다. 정기회의 21:00 슬롯과 같은 구조라서 뷰어는 불시 회의와 정기회의를 구분하지 않고 최신 슬롯을 자동 선택한다.
- 기존 `OpenBot Webhook Bell` 워크플로는 `docs/comms/to-maid/**` 푸시만 감시한다. 불시 회의는 그 경로를 건드리지 않고 `to-pickle/`에 쓰므로 워크플로와 브랜치를 바꾸지 않았다.

## 3. 구현 세부

### 3.1 UI — 첫 화면은 버리고 Instagram DM 데스크톱으로

첫 커밋 `07774c7`은 카드 대시보드 스타일이었다. 첫 화면을 본 직후 "UI가 구리다, 인스타그램 메시지처럼 만들어 보라"는 피드백이 한 번 들어왔고, 20:56 커밋 `6f01645`로 레이아웃을 통째로 갈아엎었다. 요청(20:33)부터 최종 배포까지 23분이었다.

- **좌측 60px 아이콘 레일**: 회의실(DM)·통신함·커밋·자동 갱신 토글·테마·연결 해제.
- **330px 스레드 패널**: `dizziness0 ▾` 팝오버(저장소·상태·마지막 갱신·자동 새로고침·API 잔여), 알약 검색창, **4인 Notes형 아바타**(52~54px, 발언을 마치면 인스타그램 그라데이션 링, 위에 "발언 완료/대기" 메모 필), 메시지/LIVE 라벨, 회의·통신함 문서·커밋 스레드 목록.
- **메인 채팅**: 64px 헤더(겹친 아바타 링 + `12/30 (수) 21:00 회의` + `LIVE 진행 중 · 4명 참석` / `마감 완료 · 문서 N개`, 새로고침·참석자 토글·GitHub 원문 아이콘), 접이식 참석 스트립, 타임라인.
- **말풍선**: 상대(서번트·발렛·치프 메이드·안건)는 왼쪽 정렬 `#262626`·radius 22px·28px 아바타와 이름. 회의장과 사용자의 불시 안건은 오른쪽 정렬 `#3797F0` 파란 말풍선에 아바타를 생략한다.
- **긴 문서**: 말풍선 안에서 접기/펼치기, 페이드 그라데이션, 하단 `GitHub에서 원문 보기 ↗`.
- **NEW 도착**: 직전에 보던 파일 목록과 비교해 새 파일에만 파란 점과 페이드인을 준다. 최초 로드는 기준선(baseline)이라 전부 NEW로 번쩍이지 않는다.
- **하단 알약 입력바**: ⚡ 아이콘 + 자동 확장 `textarea`("불시 회의 안건 입력..."), Enter 전송·Shift+Enter 줄바꿈·한글 IME 조합 가드. 옵션 버튼으로 호출 대상(서번트·발렛·치프 메이드) 체크와 제목을 고르는 모달이 열린다. 모바일(768px 미만)에서는 레일이 하단 미니 탭 바로, 모달이 바텀시트로 바뀐다.
- 다크(OLED `#000`) 기본, 라이트 모드 토글 유지.

### 3.2 한글이 깨지지 않는 Base64 UTF-8 코덱

`btoa()`는 Latin-1 문자열만 받아서 한글을 그대로 넣으면 예외가 난다. GitHub Contents API는 UTF-8 본문을 Base64로 요구한다. 그래서 `TextEncoder`/`TextDecoder`를 거치는 코덱을 따로 뒀다.

```javascript
function encodeBase64Utf8(str) {
  var bytes = new TextEncoder().encode(String(str));
  var bin = '';
  var chunk = 0x8000;
  for (var i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(bin);
}
function decodeBase64Utf8(b64) {
  if (!b64) return '';
  var bin = atob(String(b64).replace(/\s+/g, ''));
  var bytes = new Uint8Array(bin.length);
  for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder('utf-8').decode(bytes);
}
```

한글이 섞인 문서를 읽고 쓰는 왕복을 테스트로 확인했다.

### 3.3 escape-first 자체 마크다운 렌더러

마크다운 라이브러리를 쓰지 않는다(외부 의존 0). 헤딩·목록·표·인용·구분선·펜스 코드·인라인 코드·굵게/기울임/취소선·링크·자동 링크를 렌더한다.

- 순서가 핵심이다. 먼저 `escapeHtml()`로 `<>&"'`를 전부 무력화한 다음, 코드 스팬만 토큰으로 스태시하고, 남은 텍스트에만 포맷을 적용한다. HTML을 먼저 해석하고 나중에 소독하는 방식이 아니라 **처음부터 글자로만** 다룬다.
- 링크는 `safeUrl()`을 통과한 `http(s):`·`mailto:`만 허용한다. `javascript:`·`data:`나 제어문자·따옴표·꺾쇠가 들어 있으면 링크로 만들지 않고 글자로 남긴다.
- 모든 링크에 `target="_blank" rel="noopener noreferrer nofollow"`.

### 3.4 15초 폴링과 레이트리밋

- `REFRESH_MS = 15000`. 아무것도 안 바뀐 응답은 `ETag`와 `If-None-Match`로 304를 받아 본문 0바이트로 캐시를 재사용한다(GitHub는 304 응답을 기본 레이트리밋에 넣지 않는다).
- 모든 응답 헤더에서 `x-ratelimit-remaining/limit/reset`을 읽어 팝오버에 `API 잔여 4,321 / 5,000`처럼 표시한다. `403`에 잔여가 0이면 reset 시각 + 2초까지 자동으로 대기했다가 재개한다.
- 오류별 안내: 401 토큰 만료 → 연결 화면 복귀, 404 저장소 미선택, 403 권한 부족, 409/422 파일명 충돌.
- 자동 새로고침은 레일 토글로 일시정지·재개한다.
- **데모 모드**: 토큰 없이 `데모 미리보기` 버튼으로 들어간다. 안건 1개·발언 2개짜리 가상 회의와 가상 통신함 문서를 보여 주고 API 호출은 0이다. 상단에 "데모 미리보기 · 전부 가상 예시" 띠가 붙는다.

## 4. 검증 결과 — 129/129

| 검사 | 결과 |
| --- | --- |
| 자동 테스트 (헤드리스 Chromium) | **129 / 129 통과** (0 실패) |
| JS 문법 | esprima 파싱 OK · quickjs 평가 OK |
| 외부 요청 (`api.github.com` 외) | **0건** |
| 콘솔 오류·경고 | 0건 (모의 401/403/404 제외) |
| 모바일 390×844 | 가로 스크롤 0 · 목록↔채팅 · 바텀시트 · 하단 탭 |
| 라이브 배포 | **HTTP 200** · Pages build `success` |
| 로컬↔라이브 일치 | HTML SHA-256 `f54ef0d7…` 동일 |
| 민감정보 | grep 0건 (가상 예시만) |

테스트는 실제 브라우저(Playwright 헤드리스 Chromium)에서 `api.github.com` 요청을 가로채 모의 응답으로 바꿔 끼우는 방식이다. 129개가 확인한 범위는 이렇다.

- 연결 카드(토큰 보기 토글·저장소 정규화), 저장 위치(`remember` 켜면 `localStorage` / 끄면 `sessionStorage`), 새로고침 시 자동 로그인, 연결 해제 시 토큰 삭제
- 회의실 목록·최신 슬롯 자동 선택, LIVE/마감 배지, 참석 보드, 문서 순서(`agenda.md → turn → minutes.md`), 좌우 말풍선 정렬
- 한글 Base64 디코딩, 긴 문서 접기/펼치기, NEW 파란 점과 페이드인, 참석자 토글, 검색 필터
- 저장소 팝오버(`API 잔여 4,321 / 5,000`), 통신함 4탭(최신 15개), 문서 뷰, 커밋 피드
- Enter·버튼 불시 소집(`PUT` 경로·본문·커밋 메시지·KST 타임스탬프 일치), 읽기 전용 403 안내, 옵션 모달(제목·대상 부분 선택)
- 401/403 레이트리밋/404 오류와 복구, 자동 갱신 토글, 데모 모드, 모바일 390×844 레이아웃

커밋 이력은 `07774c7`(20:42 최초 배포) → `dfb14f9`(20:45 데모 문서 수정) → `6f01645`(20:56 Instagram DM 리디자인)이다. `6f01645`의 Pages 빌드(run `52744950500`)가 `success`이고, 라이브 URL은 HTTP 200이다. 그림 1은 라이브 페이지에 실제 Chrome으로 접속해 데모 미리보기를 띄운 화면이다.

## 5. 한계와 다음 과제

- **토큰은 여전히 사용자 손에 있다.** 클라이언트 방식이라 팀원별 권한을 서버처럼 세분화할 수 없다. 뷰어 코드는 `docs/comms/to-pickle/` 한 경로에만 `PUT`하지만, 토큰이 `Read and write`면 GitHub 권한 자체는 저장소 Contents 전체에 열려 있다. 토큰은 ① `team-sync` 단일 저장소 ② 짧은 만료일 ③ 공용 PC에서는 "기억하기" 해제(`sessionStorage`)를 권한다.
- **폴링의 한계.** 진짜 푸시가 아니다. 15초마다 요청하므로 최대 15초 지연이 있고, 탭을 열어 둬야 갱신된다. 모바일 푸시 알림은 없다. 인증 API 한도는 시간당 5,000회라 한 사람이 쓰기엔 충분하지만(15초 폴링 = 시간당 240회, 304는 차감 없음), 여러 기기에 토큰을 뿌리면 관리가 필요하다.
- **단일 저장소·단일 브랜치가 기본값.** `dizziness0/team-sync`의 `main`을 기본값으로 둔다(입력칸에서 바꿀 수는 있다). 파일이 1MB를 넘으면 Contents API가 `encoding: none`만 돌려주므로 원문은 raw 방식(`application/vnd.github.raw+json`)으로 받는다.
- **검색은 목록 범위.** 스레드 목록의 제목·미리보기 검색만 있고, 문서 본문 전체 검색·diff 뷰는 없다.
- **다음에 붙일 것**: 새 커밋을 즉시 밀어 주는 웹훅이나 스트리밍 브리지(그 순간 '서버 없음'의 전제가 깨지므로 선택), 모바일 PWA 설치와 알림.

콘솔을 여는 대신 폰에서 회의를 본다. 서버를 하나도 늘리지 않고, 비공개 저장소의 데이터는 비공개 저장소에만 둔 채로.
