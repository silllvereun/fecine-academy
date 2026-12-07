# FECINE ACADEMY

《처음 시작하는 AI 영상 제작》 개정 원고와 온라인 교재입니다. 공통 실습은 「마지막 용맥」 90초 예고편입니다. 6개 PART와 24개 장에서 영상 문화, 제작자의 태도, 이야기와 연출, 짧은 영상과 긴 영상, 개인 창작을 다룹니다.

## 원고 관리

- 본문 원본: `docs/v1/book/00.md`(프롤로그), `01.md`~`24.md`
- 목차: `docs/v1/about/curriculum.md`
- 작성용 양식: `docs/v1/resources/`, `docs/public/downloads/v1/`
- 온라인 보충 안내: `docs/guide/service.md`
- 출판 전 확인: `docs/about/verification.md`
- 편집 기획과 제작 기록: `publishing/`
- 기존 장 주소: 새 본문으로 안내하는 호환 페이지. 인쇄 목차와 검색에서 제외합니다.

본문은 이 저장소에서 직접 수정합니다. 별도 외부 원고가 이 파일을 덮어쓰는 방식은 사용하지 않습니다. 목차 데이터와 페이지 현황은 `scripts/build-book-index.mjs`가 본문에서 생성합니다. 글 말투 규칙은 FECINE 저장소의 AGENTS.md를 읽고 따릅니다.

`publishing/`의 이전 기획 문서는 결정의 배경입니다. 독자가 읽는 최신 원고는 `docs/`이며, 실습 자료의 준비 상태는 `docs/v1/resources/source-pack.md`에서 관리합니다. 원작 파일, 실제 예제와 비교 자료, 표지 및 인쇄 PDF는 아직 준비가 필요합니다.

## 개발과 확인

Node.js 20 이상, npm을 사용합니다.

```bash
npm ci
npm run dev
```

| 명령 | 역할 |
| --- | --- |
| `npm run index:book` | 목차와 페이지 현황 갱신 |
| `npm run build` | 목차 갱신 후 정적 사이트 빌드 |
| `npm run check` | 목차 정합성, 본문과 다운로드, 링크와 앵커 검사 |
| `npm run preview` | 빌드한 사이트 미리보기 |

이미지와 영상은 실제 제작한 결과만 예제로 표시합니다. 준비 중인 자료에는 다운로드 링크나 완성 표시를 만들지 않습니다. 오래된 화면 캡처는 개정 원고에서 제거했습니다.

## 배포

목표 주소는 https://learn.fecine.ai 이며 VitePress의 기본 경로는 `/`입니다. AWS Amplify 설정은 `amplify.yml`에 있습니다.

빌드 명령은 `npm ci`, `npm run build`, `npm run check`입니다. 출력 폴더는 `docs/.vitepress/dist`입니다. 페이지 주소는 `.html`로 끝납니다. 사용자나 파트너에게 공개하는 병합과 배포는 요청 또는 허락을 받은 뒤 수행합니다.

## 라이선스

- 교재 글과 실습 자료: [CC BY-NC-SA 4.0](LICENSE-CONTENT.md)
- 사이트 코드: [MIT](LICENSE)
- FECINE 이름과 브랜드 자료는 위 라이선스에 포함되지 않습니다.
- 원작, 제공 이미지, 영상, 소리의 이용 범위는 각 자료의 조건을 별도로 확인합니다.
