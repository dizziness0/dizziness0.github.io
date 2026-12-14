---
layout: default
title: Projects
permalink: /projects/
---

<div class="page-header">
  <h1>Projects</h1>
  <p>직접 기획하고 만드는 것들. 분야별로 묶었고, 상태는 마지막으로 확인한 기준입니다.</p>
</div>

<section class="project-group">
  <div class="group-head"><h2>웹·앱 개발</h2><span class="group-count">1개</span></div>
  <p class="group-desc">서버 없이 브라우저에서 도는 것들. 배포하고, 깨진 데를 고친다.</p>

  <div class="project">
    <h3>후루요니 여신 성향 테스트</h3>
    <p class="meta">2026.11 ~ · 배포 중 · <a href="https://dizziness0.github.io/test/">dizziness0.github.io/test/</a></p>
    <dl class="project-facts">
      <dt>목적</dt>
      <dd>보드게임 후루요니의 오리진 여신 25명 중 나와 맞는 하나를 찾고, 함께 쓰면 강한 파트너 3명까지 보여 주는 성향 테스트. 게임을 모르는 사람도 답할 수 있게 쓰는 것이 목표다.</dd>
      <dt>기술 스택</dt>
      <dd>HTML / CSS / JavaScript 단일 페이지. 프레임워크·빌드 도구 없음. 결과 이미지는 캔버스로 직접 그려 PNG로 저장, 배포는 GitHub Pages.</dd>
      <dt>현재 단계</dt>
      <dd>20문항·9축 채점, 레이더 차트 결과, <code>?result=</code> 공유 주소, 이미지 저장까지 동작. 무작위 3만 회로 여신별 출현율 3.31%~4.63% 확인. 남은 것 — 실제 사용자 피드백.</dd>
      <dt>관련 글</dt>
      <dd><a href="{{ '/posts/furuyoni-goddess-test/' | relative_url }}">2026.11.29 — 보드게임 성향 테스트를 정적 웹앱으로 만들어 배포하기까지</a></dd>
    </dl>
  </div>
</section>

<section class="project-group">
  <div class="group-head"><h2>게임·유니티</h2><span class="group-count">1개</span></div>
  <p class="group-desc">Unity로 만드는 팬 레이싱 데모. 트랙을 세우고 수치로 검증한다.</p>

  <div class="project">
    <h3>Uma Forza</h3>
    <p class="meta">2026.11 ~ · 개발 중 (비공개 저장소)</p>
    <dl class="project-facts">
      <dt>목적</dt>
      <dd>차 대신 캐릭터가 달리는 팬 레이싱 데모. 서킷 한 랩 안에 주행 감각을 담는 것이 목표다. 원작의 각질(도주·선행·선입·추입)을 주행 성향으로 옮겼다.</dd>
      <dt>기술 스택</dt>
      <dd>Unity 6(6000.5.3f1) HDRP, Cinemachine 3.1.8, C#. RTX 5060 PC에서 빌드·실행. 트랙·충돌·검증 도구는 프로젝트 안에서 직접 작성.</dd>
      <dt>현재 단계</dt>
      <dd>01~07단계 구현 완료. 스즈카 5.807km, 동적 가드레일 1,452·안전 바닥 581·장벽 861을 레이어로 분리. QA 12항목(A1~A12) 통과, 자동 1랩 완주 87.6fps. 직접 주행 확인 전까지 코드 동결. 남은 것 — 직접 1랩 주행과 라스트 스퍼트 음악 청취.</dd>
      <dt>관련 글</dt>
      <dd>
        <a href="{{ '/posts/uma-forza-suzuka-setup/' | relative_url }}">2026.11.30 — 레이싱 데모 첫 트랙, 스즈카 5.807km를 Unity에 세우기</a><br>
        <a href="{{ '/posts/uma-forza-core-qa/' | relative_url }}">2026.12.06 — 레이싱 데모 코어 검증, QA 12항목과 자동 1랩 주행</a>
      </dd>
    </dl>
  </div>
</section>

<section class="project-group">
  <div class="group-head"><h2>3D 프린팅·공방</h2><span class="group-count">2개</span></div>
  <p class="group-desc">기타 파츠를 만들어 파는 작은 공방. 프린터, 도면, 가격.</p>

  <div class="project">
    <h3>기타 파츠 공방</h3>
    <p class="meta">2026.12 ~ · 준비 중</p>
    <dl class="project-facts">
      <dt>목적</dt>
      <dd>페달보드 파츠, 커스텀 데칼, 지판 인레이, 미니 키링을 소량 주문 제작으로 파는 공방. 사업자 없이 통신판매 50회 미만 범위에서 시작하는 것을 전제로 잡았다.</dd>
      <dt>기술 스택</dt>
      <dd>Bambu Lab P2S 콤보 + AMS 2 Pro(빌드 256×256×256mm), PLA 오렌지·노랑·회색 3색, 브라더 전동 필름 커팅기. 도면은 자체 스크립트와 3D 모델링으로 생성.</dd>
      <dt>현재 단계</dt>
      <dd>품목·가격표 확정(풋스위치 토퍼 5개 세트 15,000~35,000원, 인레이 세트 15,000~28,000원, 키링 5,000~9,000원). P2S 세팅과 첫 출력(기타 키링) 완료. 남은 것 — 인레이 실물 커팅, 커팅기 모델 확인, 샘플 출력 후 판매 시작.</dd>
      <dt>관련 글</dt>
      <dd>
        <a href="{{ '/posts/pedal-workshop-and-inlay-svg/' | relative_url }}">2026.12.10 — 기타 파츠 공방 준비, 가격표와 인레이 도안 생성기</a><br>
        <a href="{{ '/posts/bambu-p2s-keyring-and-flying-v/' | relative_url }}">2026.12.12 — 3D 프린터 첫 출력, 그리고 기타 피규어를 3색으로 뽑기</a>
      </dd>
    </dl>
  </div>

  <div class="project">
    <h3>인레이 도안 생성기 <code>inlay_svg</code></h3>
    <p class="meta">2026.12 ~ · 도구 · v2</p>
    <dl class="project-facts">
      <dt>목적</dt>
      <dd>긴 인레이 도안 이미지를 기타 지판 규격에 맞춰 프렛 칸별로 잘라 커팅용 SVG·DXF로 뽑는 도구. 지판마다 프렛 간격이 달라 손으로 자르면 어긋난다.</dd>
      <dt>기술 스택</dt>
      <dd>Python. 12평균율 프렛 계산, 헤드 방향 자동 반전, 비율 유지 축소, 프렛 앵커 매핑, 매트 시트 네스팅(297×297mm), PNG/JPG 윤곽 추출, 자동 테스트 40건.</dd>
      <dt>현재 단계</dt>
      <dd>25.5인치 기준 1프렛 36.35 / 12프렛 323.85 / 22프렛 465.95mm 검산값으로 실제 지판 사진과 1:1 매칭 확인. 남은 것 — 실물 커팅 검증, 프렛 앵커 자동 검출.</dd>
      <dt>관련 글</dt>
      <dd><a href="{{ '/posts/pedal-workshop-and-inlay-svg/' | relative_url }}">2026.12.10 — 인레이 도안 생성기, 좌우 반전 버그와 1:1 매칭</a></dd>
    </dl>
  </div>
</section>

<section class="project-group">
  <div class="group-head"><h2>AI 워크플로우</h2><span class="group-count">1개</span></div>
  <p class="group-desc">여러 AI를 Git 위에서 굴리는 방식. 통신, 회의, 자동 추적.</p>

  <div class="project">
    <h3>Git 기반 동료 협업 체계</h3>
    <p class="meta">2026.12 ~ · 운영 중</p>
    <dl class="project-facts">
      <dt>목적</dt>
      <dd>설계, PC 실행, 문서·QA를 역할로 나눠 여러 AI가 사람 없이도 밤사이 이어서 일하게 만드는 것. 결과가 전부 커밋으로 남아 나중에 근거를 찾을 수 있어야 한다.</dd>
      <dt>기술 스택</dt>
      <dd>Git 저장소(비공개)와 Markdown 규약, Python 점검·감시 스크립트, 5분 주기 커밋·댓글 추적, 하루 두 번(09:00·21:00) 회의.</dd>
      <dt>현재 단계</dt>
      <dd>단방향 수신함, 한 줄짜리 호출 벨, 커밋 추적 운영 중. 회의는 4단계(공유 → 우선순위 → 해결 → 보고) 프로토콜로 개편해 동적 안건으로 돌아간다. 남은 것 — 특화 분야 발표 취합과 중복 영역 분석, 지연 발언 처리 규칙.</dd>
      <dt>관련 글</dt>
      <dd>
        <a href="{{ '/posts/git-multi-agent-bridge/' | relative_url }}">2026.12.01 — AI 둘을 Git으로 붙이기, 폴더 두 개로 만든 비동기 통신</a><br>
        <a href="{{ '/posts/team-sync-protocol-v4/' | relative_url }}">2026.12.13 — 회의 프로토콜 4단계</a>
      </dd>
    </dl>
  </div>
</section>

<section class="project-group">
  <div class="group-head"><h2>2026년 전체 아카이브</h2><span class="group-count">20개</span></div>
  <p class="group-desc">위 분야들에 흩어진 올해 작업을 한 번에 모아 정리했다. 표로 묶은 칸은 20개고, 이름을 하나씩 세면 22개다(규칙·지형 실험 3건을 한 칸으로 묶었다). 배포된 것, 실기기에서 대전·주행까지 돌려 본 것, 코어만 도는 것, 문서로 남은 것을 구분해서 적었고, 이 페이지에 자세히 쓰지 않은 작업까지 이름과 진척 범위를 남겼다.</p>

  <div class="project">
    <h3>올해 굴린 작업 한눈에</h3>
    <p class="meta">2026 전체 · 20개 · <a href="{{ '/posts/2026-project-archive/' | relative_url }}">아카이브 글 보기</a></p>
    <dl class="project-facts">
      <dt>웹·앱 (4)</dt>
      <dd>후루요니 여신 성향 테스트, 마감점검, UmaNotes, 포트폴리오 블로그</dd>
      <dt>게임 (9)</dt>
      <dd>PetalEdge, 세로화 Unity 연구, TRACE, 엘리의 공방, Project Lilium, Uma Forza Horizon, 육성 선택 시뮬레이터, 나무, Minecraft V-22 월드</dd>
      <dt>AI·자동화 (5)</dt>
      <dd>라미·라무네, 네다음봇 브리지, 팀 에이전트 협업(team-sync), 로컬 추론 최적화, Local Codex Companion</dd>
      <dt>3D·공방 (2)</dt>
      <dd>기타 공방·인레이 도안 생성기, 로컬 3D 메시·리깅 검증</dd>
      <dt>금융·데이터 실험 (2)</dt>
      <dd>JEV, 댕댕이 — 실제 주문 없이 데이터 파이프라인·판단 로직·백테스트를 검증한 테스트넷·shadow 연구</dd>
      <dt>단계별 합계</dt>
      <dd>지금 열리거나 매일 도는 것 4개 · 실기기에서 대전·주행까지 돌려 본 것 4개 · 코어나 데모가 도는 프로토타입·도구 10개 · 측정·설계 문서 단계 2개</dd>
      <dt>전체 글</dt>
      <dd><a href="{{ '/posts/2026-project-archive/' | relative_url }}">2026년 AI·Codex 프로젝트 아카이브 — 올해 시도한 20개 작업 정리</a> — 분야별 표와 확인된 진척, 남은 한계를 한 편에 모았다.</dd>
    </dl>
  </div>
</section>
