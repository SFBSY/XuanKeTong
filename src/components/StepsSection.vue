<script setup>
const steps = [
  {
    num: '01',
    title: '完善专业信息',
    desc: '录入你的学院、专业与年级，系统自动匹配对应的培养方案。',
  },
  {
    num: '02',
    title: '查看培养方案',
    desc: '了解本专业的必修课、选修课与学分要求，毕业规划心中有数。',
  },
  {
    num: '03',
    title: '参考评价推荐',
    desc: '查看课程评分、同学真实评价与热门推荐，选课不再踩坑。',
  },
  {
    num: '04',
    title: '生成选课计划',
    desc: '结合个人发展目标生成专属课表，从容完成本学期选课。',
  },
]
</script>

<template>
  <section id="steps" class="section">
    <div class="container">
      <div class="section-head">
        <span class="section-tag">选课流程</span>
        <h2 class="section-title">四步轻松选好课</h2>
        <p class="section-desc">从了解培养方案到完成选课，选课通一路相伴。</p>
      </div>

      <div class="steps">
        <div v-for="(s, i) in steps" :key="s.num" class="step">
          <div class="step-top">
            <span class="step-num">{{ s.num }}</span>
            <span v-if="i < steps.length - 1" class="step-line"></span>
          </div>
          <h3 class="step-title">{{ s.title }}</h3>
          <p class="step-desc">{{ s.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.step {
  position: relative;
}

.step-top {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.step-num {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  font-size: 18px;
  font-weight: 800;
  color: #fff;
  background: var(--gradient);
  border-radius: 14px;
  flex-shrink: 0;
}

.step-line {
  flex: 1;
  height: 2px;
  margin: 0 16px;
  background: linear-gradient(90deg, #d9c6f4, var(--border));
  border-radius: 2px;
}

.step-title {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 8px;
}

.step-desc {
  font-size: 14px;
  color: var(--text-muted);
  line-height: 1.65;
}

@media (max-width: 860px) {
  .steps {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .step-line {
    display: none;
  }
}
</style>
