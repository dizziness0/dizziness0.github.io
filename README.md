# dizziness0.github.io

`dizziness0`의 작업 기록 블로그입니다. Jekyll 기반 정적 사이트로 GitHub Pages에서 빌드됩니다.
외부 테마나 플러그인 없이 자체 레이아웃과 CSS만 사용합니다.

- 사이트: https://dizziness0.github.io/
- 후루요니 여신 성향 테스트: https://dizziness0.github.io/test/

## 구조

```
_config.yml            사이트 설정 (제목·주소·기본 레이아웃)
_layouts/default.html  공통 뼈대 (헤더·내비·푸터)
_layouts/post.html     글 레이아웃
index.html             홈 — 글 목록
projects.md            /projects/ 프로젝트 요약
about.md               /about/ 소개
_posts/                글 (파일명 YYYY-MM-DD-slug.md)
assets/css/style.css   스타일 (라이트/다크 자동)
404.html               없는 페이지 안내
```

## 글 추가하기

`_posts/`에 `YYYY-MM-DD-slug.md` 파일을 만들고 아래 머리말을 넣습니다.

```
---
title: "글 제목"
date: 2026-12-14 12:40:00 +0900
summary: "목록에 보일 한 줄 요약"
---
```

본문은 마크다운입니다. 파일을 `main`에 푸시하면 GitHub Pages가 몇 분 안에 다시 빌드합니다.
주소는 `/posts/slug/` 형태가 됩니다.

`date`는 푸시하는 시각보다 앞선 시각으로 넣습니다. Jekyll 기본 설정이 미래 날짜 글을
목록에서 빼기 때문에, 지금보다 뒤 시간을 적으면 그 푸시에서는 글이 보이지 않습니다.
