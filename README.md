# dizziness0.github.io

`dizziness0`의 작업 기록 블로그입니다. Jekyll 기반 정적 사이트로 GitHub Pages에서 빌드됩니다.
외부 테마나 플러그인 없이 자체 레이아웃과 CSS·JS만 사용합니다.

- 사이트: https://dizziness0.github.io/
- 네이버 블로그 미러: https://blog.naver.com/csjzzzang
- 후루요니 여신 성향 테스트: https://dizziness0.github.io/test/

## 구조

```
_config.yml                 사이트 설정 (제목·주소·기본 레이아웃)
_data/categories.yml        분야 카테고리 4종 (slug·이름·설명)
_layouts/default.html       공통 뼈대 (헤더·내비·푸터)
_layouts/post.html          글 레이아웃 (날짜·카테고리 배지·같은 분야 글)
_layouts/category.html      분야별 목록 레이아웃
_includes/category-tabs.html  분야 필터 탭
_includes/post-card.html    글 목록 카드
index.html                  홈 — 분야 필터 + 날짜별 글 목록
categories/*.md             /category/<slug>/ 분야별 목록 4개
projects.md                 /projects/ 분야별 프로젝트 정리
about.md                    /about/ 소개
_posts/                     글 (파일명 YYYY-MM-DD-slug.md)
assets/css/style.css        스타일 (라이트/다크 자동)
assets/js/site.js           홈 분야 필터
404.html                    없는 페이지 안내
```

## 분야 카테고리

`_data/categories.yml`에 정의된 4개로 나뉩니다.

| slug | 이름 |
|---|---|
| `web-app` | 웹·앱 개발 |
| `game-dev` | 게임·유니티 |
| `workshop-3d` | 3D 프린팅·공방 |
| `ai-workflow` | AI 워크플로우 |

- 홈 상단 탭은 JavaScript 없이도 동작합니다. 탭을 누르면 `/category/<slug>/`로 이동하고, JS가 켜져 있으면 같은 화면에서 바로 걸러 줍니다.
- 글 카드와 글 상단에 날짜(`YYYY.MM.DD`)와 분야 배지가 붙습니다.
- 분야 페이지는 `site.categories`만 써서 만들어 외부 플러그인이 필요 없습니다.

## 글 추가하기

`_posts/`에 `YYYY-MM-DD-slug.md` 파일을 만들고 아래 머리말을 넣습니다.

```
---
title: "글 제목"
date: 2026-12-14 12:40:00 +0900
categories: [game-dev]
summary: "목록에 보일 한 줄 요약"
---
```

`categories`에 위 표의 slug를 하나 넣으면 카테고리 페이지·탭·배지에 자동으로 붙습니다.
`summary`는 목록 카드와 검색 설명에 쓰입니다. 본문은 마크다운입니다.

파일을 `main`에 푸시하면 GitHub Pages가 몇 분 안에 다시 빌드하고, 주소는 `/posts/slug/`가 됩니다.

`date`는 푸시하는 시각보다 앞선 시각으로 넣습니다. Jekyll 기본 설정이 미래 날짜 글을
목록에서 빼기 때문에, 지금보다 뒤 시간을 적으면 그 푸시에서는 글이 보이지 않습니다.

## 네이버 블로그 미러

이 저장소가 원본이고, 같은 글을 네이버 블로그(https://blog.naver.com/csjzzzang)에 미러링해 올립니다.

- 원본: `_posts/`의 마크다운. 수정·추가는 이 저장소에서 먼저 합니다.
- 미러: 네이버 블로그. 본문 끝에 원문 링크를 답니다.
- 두 곳 내용이 다르면 이 저장소(`main`)가 기준입니다.

## 새 분야 추가하기

`_data/categories.yml`에 항목을 넣고, `categories/<slug>.md`를 하나 더 만들면 됩니다.

```
---
layout: category
title: "새 분야"
category: new-slug
desc: "한 줄 설명"
permalink: /category/new-slug/
---
```

배지 색은 `assets/css/style.css`의 `--cat-*` 변수에 추가합니다.
