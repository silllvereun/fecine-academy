<script setup lang="ts">
import { withBase } from 'vitepress'

const shots = {
  wide: '긴 복도 오른쪽에 한 사람이 닫힌 문을 향해 서 있다.',
  medium: '옆을 바라보는 얼굴과 문을 두드리려고 든 손이 함께 보인다.',
  hand: '청록색 소매 끝에서 내민 손과 나무 문 위에 드리운 그림자.',
  face: '입술을 살짝 벌리고 문을 바라보는 인물의 옆얼굴.',
}

defineProps<{
  shot: keyof typeof shots
  label: string
  effect?: 'dim' | 'contrast' | 'muted' | 'warm'
}>()
</script>

<template>
  <figure class="door-frame">
    <div class="viewfinder">
      <img :src="withBase('/images/v1/door/shots.webp')" :alt="shots[shot]"
           :class="[shot, effect]" width="1536" height="1024" loading="lazy" />
    </div>
    <figcaption><strong>{{ label }}</strong><slot /></figcaption>
  </figure>
</template>

<style scoped>
.door-frame {
  min-width: 0;
  margin: 0;
  break-inside: avoid;
}
.viewfinder {
  position: relative;
  aspect-ratio: 3 / 2;
  overflow: hidden;
  border-radius: 6px;
}
/* The four frames share one sheet. Trim just inside the seams. */
.door-frame .viewfinder img {
  position: absolute;
  width: 202%;
  max-width: none;
  height: 202%;
  margin: 0;
  border: 0;
  border-radius: 0;
}
.wide, .hand { left: -0.5%; }
.medium, .face { right: -0.5%; }
.wide, .medium { top: -0.5%; }
.hand, .face { bottom: -0.5%; }
.dim { filter: brightness(0.63); }
.contrast { filter: contrast(1.55); }
.muted { filter: saturate(0.15); }
.warm { filter: sepia(0.5) saturate(1.45); }
figcaption {
  margin-top: 6px;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.55;
  word-break: keep-all;
}
strong {
  display: block;
  color: var(--vp-c-text-1);
  font-size: 15px;
}
</style>
