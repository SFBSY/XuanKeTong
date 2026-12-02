<script setup>
import { computed } from 'vue'

const props = defineProps({
  // [{ id, label, value }]
  dimensions: { type: Array, required: true },
  selectedId: { type: String, default: null },
  max: { type: Number, default: 100 },
})

const emit = defineEmits(['select'])

const CX = 190
const CY = 170
const RADIUS = 100
const LABEL_OFFSET = 30

const n = computed(() => props.dimensions.length)

function angleAt(i) {
  return -Math.PI / 2 + i * ((2 * Math.PI) / n.value)
}

function point(r, i) {
  const a = angleAt(i)
  return { x: CX + r * Math.cos(a), y: CY + r * Math.sin(a) }
}

// 同心网格环（0.25 / 0.5 / 0.75 / 1.0）
const rings = computed(() =>
  [0.25, 0.5, 0.75, 1].map((f) =>
    props.dimensions.map((_, i) => {
      const p = point(RADIUS * f, i)
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`
    }).join(' ')
  )
)

// 从圆心到各顶点的轴线
const spokes = computed(() =>
  props.dimensions.map((_, i) => point(RADIUS, i))
)

// 数据多边形
const polygon = computed(() =>
  props.dimensions.map((d, i) => point(RADIUS * (d.value / props.max), i))
)

const polygonPoints = computed(() =>
  polygon.value.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')
)

// 顶点标记
const vertices = computed(() =>
  polygon.value.map((p, i) => ({ ...p, id: props.dimensions[i].id, value: props.dimensions[i].value }))
)

// 维度文字标签
const labels = computed(() =>
  props.dimensions.map((d, i) => {
    const a = angleAt(i)
    const cos = Math.cos(a)
    const sin = Math.sin(a)
    const x = CX + (RADIUS + LABEL_OFFSET) * cos
    const y = CY + (RADIUS + LABEL_OFFSET) * sin

    let anchor = 'middle'
    if (cos > 0.35) anchor = 'start'
    else if (cos < -0.35) anchor = 'end'

    let dy = 4
    if (sin < -0.35) dy = -4
    else if (sin > 0.35) dy = 14

    return { id: d.id, label: d.label, value: d.value, x, y, anchor, dy }
  })
)

function select(id) {
  emit('select', id)
}
</script>

<template>
  <svg class="radar" viewBox="0 0 380 340" role="img" :aria-label="'六维能力画像'">
    <!-- 网格环 -->
    <polygon v-for="(r, i) in rings" :key="'ring-' + i" class="radar-ring" :points="r" />

    <!-- 轴线 -->
    <line
      v-for="(s, i) in spokes"
      :key="'spoke-' + i"
      class="radar-spoke"
      :x1="CX"
      :y1="CY"
      :x2="s.x"
      :y2="s.y"
    />

    <!-- 数据面积 -->
    <polygon class="radar-area" :points="polygonPoints" />

    <!-- 顶点标记 -->
    <circle
      v-for="v in vertices"
      :key="'v-' + v.id"
      class="radar-dot"
      :class="{ active: v.id === selectedId }"
      :cx="v.x"
      :cy="v.y"
      :r="v.id === selectedId ? 5.5 : 4"
      @click="select(v.id)"
    >
      <title>{{ labels.find((l) => l.id === v.id)?.label }}：{{ v.value }}</title>
    </circle>

    <!-- 维度标签 -->
    <text
      v-for="l in labels"
      :key="'l-' + l.id"
      class="radar-label"
      :class="{ active: l.id === selectedId }"
      :x="l.x"
      :y="l.y"
      :text-anchor="l.anchor"
      :dy="l.dy"
      @click="select(l.id)"
    >
      {{ l.label }}
    </text>
  </svg>
</template>

<style scoped>
.radar {
  width: 100%;
  max-width: 420px;
  height: auto;
  display: block;
  margin: 0 auto;
}

.radar-ring {
  fill: none;
  stroke: var(--border);
  stroke-width: 1;
}

.radar-spoke {
  stroke: var(--border);
  stroke-width: 1;
}

.radar-area {
  fill: rgba(79, 70, 229, 0.12);
  stroke: var(--primary);
  stroke-width: 2;
  stroke-linejoin: round;
}

.radar-dot {
  fill: var(--primary);
  stroke: #fff;
  stroke-width: 2;
  cursor: pointer;
  transition: r 0.15s ease;
}

.radar-dot.active {
  fill: var(--accent);
}

.radar-label {
  font-size: 14px;
  font-weight: 600;
  fill: var(--text-muted);
  cursor: pointer;
  transition: fill 0.15s ease;
}

.radar-label:hover {
  fill: var(--text);
}

.radar-label.active {
  fill: var(--text);
  font-weight: 800;
}
</style>
