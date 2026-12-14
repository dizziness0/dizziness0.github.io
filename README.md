# dizziness0.github.io

`dizziness0`의 작업 기록 블로그입니다. 테마는 [Chirpy](https://github.com/ToasT1ng/jekyll-theme-chirpy)
(원본 [cotes2020/jekyll-theme-chirpy](https://github.com/cotes2020/jekyll-theme-chirpy) 6.4.2)를
저장소에 그대로 넣어 씁니다. GitHub Pages가 `main` 브랜치를 Jekyll로 빌드해 배포합니다.

- 사이트: https://dizziness0.github.io/
- 네이버 블로그 미러: https://blog.naver.com/csjzzzang
- 후루요니 여신 성향 테스트: https://dizziness0.github.io/test/

## 구조

```
_config.yml                 사이트 설정 (제목·태그라인·아바타·플러그인)
Gemfile                     로컬 빌드용 (GitHub Pages와 같은 gem 세트)
index.html                  홈 (layout: home)
_tabs/                      사이드바 메뉴
  categories.md             /categories/ 분야 전체 목록
  tags.md                   /tags/ 태그 전체 목록
  archives.md               /archives/ 날짜별 아카이브
  projects.md               /projects/ 프로젝트 정리
  about.md                  /about/ 소개
_posts/                     글 (파일명 YYYY-MM-DD-slug.md → /posts/slug/)
categories/                 분야별 글 목록 페이지 (생성 파일)
tags/                       태그별 글 목록 페이지 (생성 파일)
assets/img/avatar.png       사이드바 아바타
assets/img/favicons/        파비콘 (아바타에서 생성)
assets/js/dist/             테마 JS 빌드 결과
_layouts/ _includes/ _sass/ 테마 파일 (Chirpy 6.4.2)
_data/                      테마 데이터 (로케일, 사이드바 연락처)
tools/gen-taxonomy.py       categories/·tags/ 페이지 생성 스크립트
```

## 글 추가하기

`_posts/`에 `YYYY-MM-DD-slug.md`를 만들고 아래 머리말을 넣습니다.

```
---
title: "글 제목"
date: 2026-12-14 12:40:00 +0900
categories: [게임·유니티]
tags: [유니티, 레이싱데모]
description: "목록과 검색 결과에 보일 한 줄 요약"
---
```

- `categories`는 분야 하나를 넣습니다: `웹·앱 개발`, `게임·유니티`, `3D 프린팅·공방`, `AI 워크플로우`.
- `tags`는 자유롭게. 새 태그를 쓰면 아래 생성 스크립트를 다시 돌립니다.
- 주소는 `/posts/<파일명의 slug>/`가 됩니다. 파일명 slug를 바꾸면 기존 링크가 깨집니다.
- `date`는 푸시하는 시각보다 앞선 시각으로 넣습니다. Jekyll 기본 설정이 미래 날짜 글을 목록에서 빼기 때문입니다.

분야나 태그가 새로 생겼으면:

```bash
python3 tools/gen-taxonomy.py
git add categories tags
```

`tools/gen-taxonomy.py`는 `_posts/`의 머리말을 읽어 `categories/<slug>.md`와
`tags/<slug>.md`를 다시 만듭니다. 글에서 사라진 분야·태그의 파일은 지웁니다.

## GitHub Pages 빌드 방식

- Pages 설정은 `main` 브랜치 / 루트, 빌드 방식은 Jekyll(legacy)입니다.
  저장소에 워크플로우 파일을 두지 않으므로 GitHub Actions를 쓰지 않습니다.
- legacy 빌드는 **Jekyll 3.10 + safe 모드**이고, 쓸 수 있는 플러그인이 정해져 있습니다
  (`_config.yml`의 `whitelist`·`plugins`: jekyll-paginate, jekyll-seo-tag,
  jekyll-sitemap, jekyll-include-cache, jekyll-redirect-from).
- Chirpy가 기본으로 쓰는 `jekyll-archives`는 이 목록에 없습니다. 그래서 분야·태그 페이지를
  플러그인 대신 파일로 만들고, 두 레이아웃이 `site.categories`·`site.tags`에서 글을 읽도록
  고쳤습니다.
- 같은 이유로 테마 파일 몇 곳을 Jekyll 3.10에 맞게 고쳐 두었습니다. 테마를 새 버전으로
  올릴 때는 아래 수정을 다시 적용해야 합니다.
  - `_includes/read-time.html` — `number_of_words`에 모드 인자를 넘기지 않음
  - `_layouts/home.html` — `where_exp`에서 `and` 대신 필터 두 번
  - `_includes/sidebar.html` — Jekyll 3.10은 컬렉션 `sort_by`를 무시하므로 탭을 `order`로 정렬
  - `_layouts/category.html`, `_layouts/tag.html` — `page.posts`(jekyll-archives) 대신
    `site.categories`·`site.tags`에서 글을 읽고, 분야 페이지의 한 줄 설명을 출력
  - `_includes/head.html`, `assets/js/data/swconf.js` — GitHub Pages가 `theme:
    jekyll-theme-primer`를 끼워 넣어 스타일시트 경로가 Primer로 바뀌므로 Chirpy CSS 경로를 직접 지정
  - `_includes/refactor-content.html` — 주석 안에 태그를 쓰지 않도록 문구만 정리

## 로컬에서 빌드

```bash
bundle install
bundle exec jekyll serve --safe
```

`--safe`를 붙이면 GitHub Pages와 같은 방식(safe 모드, whitelist 플러그인만)으로 빌드합니다.
출력은 `_site/`에 생기고 `.gitignore`에 들어 있습니다.

## 그 밖에

- 댓글: 백엔드를 두지 않았습니다(`comments.active` 비움).
- PWA·서비스워커: 껐습니다(`pwa.enabled: false`). 캐시된 옛 화면이 남지 않게 하려는 선택입니다.
- 검색: 테마 내장 검색(`/search/`? 아니고 상단 검색 아이콘)이 `assets/js/data/search.json`을 읽습니다.
- 네이버 블로그 미러: 이 저장소가 원본입니다. 같은 글을 네이버 블로그에도 올리고, 두 곳이
  다르면 `main`이 기준입니다.
