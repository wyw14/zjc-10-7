<template>
  <div class="card">
    <span class="date-label">📅 {{ formatDate(data.date) }}</span>

    <div v-if="streakData" class="streak-banner" :class="streakBannerClass">
      <div class="streak-banner-icon">{{ streakBannerIcon }}</div>
      <div class="streak-banner-text">{{ streakBannerText }}</div>
    </div>

    <div v-if="streakData" class="streak-stats">
      <div class="streak-stat current">
        <div class="streak-stat-num">{{ streakData.currentStreak }}</div>
        <div class="streak-stat-label">🔥 当前连续</div>
      </div>
      <div class="streak-stat longest">
        <div class="streak-stat-num">{{ streakData.longestStreak }}</div>
        <div class="streak-stat-label">🏆 最长连续</div>
      </div>
      <div class="streak-stat break-info">
        <div class="streak-stat-num">{{ lastBreakDisplay }}</div>
        <div class="streak-stat-label">💔 最近中断</div>
      </div>
    </div>

    <div v-if="data.answered" class="status-badge status-answered">
      ✓ 今日已回答
    </div>
    <div v-else class="status-badge status-unanswered">
      ⏰ 等待你的回答
    </div>

    <div class="question-text">
      {{ data.question.question }}
    </div>

    <label class="answer-label">✍️ 我的回答：</label>

    <textarea
      v-model="localAnswer"
      class="answer-textarea"
      placeholder="在这里写下你的思考和答案..."
      :disabled="submitting"
    ></textarea>

    <button
      class="submit-btn"
      :disabled="submitting || !localAnswer.trim()"
      @click="handleSubmit"
    >
      {{ submitting ? '保存中...' : '💾 保存回答' }}
    </button>

    <div v-if="data.answered && data.answer" class="displayed-answer">
      <h4>📝 已保存的回答：</h4>
      <p>{{ data.answer }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  todayData: Object,
  streakData: Object,
  submitting: Boolean
})

const emit = defineEmits(['submit'])

const data = ref(props.todayData)
const localAnswer = ref('')

watch(() => props.todayData, (newVal) => {
  if (newVal) {
    data.value = newVal
    localAnswer.value = newVal.answer || ''
  }
}, { immediate: true })

const lastBreakDisplay = computed(() => {
  if (!props.streakData || !props.streakData.lastBreakDate) return '无'
  return formatDate(props.streakData.lastBreakDate)
})

const streakBannerClass = computed(() => {
  if (!props.streakData) return ''
  const s = props.streakData.currentStreak
  if (s >= 7) return 'streak-hot'
  if (s >= 3) return 'streak-warm'
  if (s >= 1) return 'streak-started'
  return 'streak-cold'
})

const streakBannerIcon = computed(() => {
  if (!props.streakData) return ''
  const s = props.streakData.currentStreak
  if (s >= 7) return '🔥'
  if (s >= 3) return '⚡'
  if (s >= 1) return '🌱'
  return '💤'
})

const streakBannerText = computed(() => {
  if (!props.streakData) return ''
  const s = props.streakData.currentStreak
  if (s >= 30) return `太厉害了！已连续坚持 ${s} 天，毅力惊人！`
  if (s >= 14) return `非常棒！连续 ${s} 天打卡，保持下去！`
  if (s >= 7) return `一周达成！连续 ${s} 天，继续加油！`
  if (s >= 3) return `连续 ${s} 天了，势头不错！`
  if (s >= 1) return `连续 ${s} 天，今天也要坚持哦！`
  if (props.streakData.lastBreakDate) {
    return '连续记录中断了，今天重新开始吧！'
  }
  return '开始你的每日问答之旅吧！'
})

function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日 ${weekdays[d.getDay()]}`
}

function handleSubmit() {
  emit('submit', localAnswer.value)
}
</script>
