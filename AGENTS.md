# 글 말투

문서나 화면 문구를 쓰기 전에 FECINE 저장소의 `AGENTS.md`를 읽고 그대로 따른다. 말투 규칙은 그 파일에서만 고치고, 여기에는 옮겨 적지 않는다.

```sh
gh api repos/silllvereun/fecine.ai/contents/AGENTS.md -H "Accept: application/vnd.github.raw"
```

교재와 관련된 모든 작업을 시작할 때 「글 말투」의 「FECINE ACADEMY 교재 집필」을 먼저 읽고, 작업을 마칠 때 같은 항목의 예문과 검토 기준으로 다시 읽어 본다. 기본 브랜치에 해당 항목이 아직 없으면 [FECINE의 집필 규칙](https://github.com/silllvereun/fecine.ai/blob/25f197acbcb7d0e96f1f25adf45ed24ef680e9de/AGENTS.md#fecine-academy-교재-집필)에서 그 항목만 추가로 읽는다.

```sh
gh api "repos/silllvereun/fecine.ai/contents/AGENTS.md?ref=25f197acbcb7d0e96f1f25adf45ed24ef680e9de" -H "Accept: application/vnd.github.raw"
```

# 작업을 마칠 때

사용자나 파트너가 보게 되는 변경을 끝내면, 결과를 보고한 뒤 "이번 변경사항을 안내 포스터나 영상으로 만들까요?"라고 묻고, 답을 받은 다음에 진행한다. 만드는 방법은 FECINE 저장소 `AGENTS.md`의 「변경 안내 자료」를 따른다.
