<template>
  <el-dialog
    v-model="visible"
    title="入驻历史记录"
    width="680px"
    :close-on-click-modal="false"
    @close="handleClose"
  >
    <div class="unit-header">
      <el-descriptions :column="3" border size="small">
        <el-descriptions-item label="铺位编号">{{ unit?.code }}</el-descriptions-item>
        <el-descriptions-item label="铺位名称">{{ unit?.name }}</el-descriptions-item>
        <el-descriptions-item label="使用面积">{{ unit?.area }} ㎡</el-descriptions-item>
      </el-descriptions>
    </div>

    <el-divider content-position="left">入驻记录</el-divider>

    <div v-if="historyList.length > 0" class="history-timeline">
      <el-timeline>
        <el-timeline-item
          v-for="(record, index) in historyList"
          :key="record.id"
          :timestamp="formatPeriod(record.startDate, record.endDate)"
          :color="timelineColor(record.status)"
          placement="top"
        >
          <div class="history-card">
            <div class="history-header">
              <div class="store-info">
                <span class="store-name">{{ record.storeName }}</span>
                <el-tag :type="statusTagType(record.status)" size="small" effect="light">
                  {{ statusLabel(record.status) }}
                </el-tag>
              </div>
              <el-tag v-if="record.storeCategory" type="info" size="small">{{ record.storeCategory }}</el-tag>
            </div>
            <div class="history-details">
              <div class="detail-item">
                <span class="label">租期开始</span>
                <span class="value">{{ record.startDate }}</span>
              </div>
              <div class="detail-item">
                <span class="label">租期结束</span>
                <span class="value">{{ record.endDate || '至今' }}</span>
              </div>
              <div class="detail-item">
                <span class="label">月租金</span>
                <span class="value price">¥{{ record.rentAmount?.toLocaleString() }}</span>
              </div>
              <div class="detail-item">
                <span class="label">租期时长</span>
                <span class="value">{{ calcDuration(record.startDate, record.endDate) }}</span>
              </div>
            </div>
          </div>
        </el-timeline-item>
      </el-timeline>
    </div>

    <el-empty v-else description="暂无入驻历史记录" :image-size="100" />

    <template #footer>
      <el-button @click="handleClose">关闭</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { ShopUnit } from '@/views/store/data/buildingUnitData'

const props = withDefaults(defineProps<{
  modelValue?: boolean
  unit?: ShopUnit | null
}>(), {
  modelValue: false,
  unit: null,
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
}>()

const visible = ref(props.modelValue)

watch(() => props.modelValue, (val) => {
  visible.value = val
})

watch(visible, (val) => {
  emit('update:modelValue', val)
})

const historyList = computed(() => {
  if (!props.unit?.occupancyHistory) return []
  return [...props.unit.occupancyHistory].sort((a, b) => {
    if (a.status === 'current') return -1
    if (b.status === 'current') return 1
    return b.startDate.localeCompare(a.startDate)
  })
})

function formatPeriod(start: string, end: string | null) {
  return `${start} ~ ${end || '至今'}`
}

function calcDuration(start: string, end: string | null) {
  const startDate = new Date(start)
  const endDate = end ? new Date(end) : new Date()
  const months = (endDate.getFullYear() - startDate.getFullYear()) * 12
    + (endDate.getMonth() - startDate.getMonth())
  if (months < 12) {
    return `${months} 个月`
  }
  const years = Math.floor(months / 12)
  const remainMonths = months % 12
  return remainMonths > 0 ? `${years} 年 ${remainMonths} 个月` : `${years} 年`
}

function timelineColor(status: string) {
  switch (status) {
    case 'current': return '#6366f1'
    case 'expired': return '#94a3b8'
    case 'pending': return '#f59e0b'
    default: return '#94a3b8'
  }
}

function statusTagType(status: string) {
  switch (status) {
    case 'current': return 'primary'
    case 'expired': return 'info'
    case 'pending': return 'warning'
    default: return 'info'
  }
}

function statusLabel(status: string) {
  switch (status) {
    case 'current': return '当前'
    case 'expired': return '已结束'
    case 'pending': return '待生效'
    default: return status
  }
}

function handleClose() {
  visible.value = false
}
</script>

<style scoped lang="scss">
.unit-header {
  margin-bottom: 8px;
}

.history-timeline {
  max-height: 420px;
  overflow-y: auto;
  padding-right: 8px;

  .history-card {
    background: #f8fafc;
    border-radius: 10px;
    padding: 14px 16px;
    border: 1px solid #f1f5f9;
  }

  .history-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;

    .store-info {
      display: flex;
      align-items: center;
      gap: 8px;

      .store-name {
        font-size: 15px;
        font-weight: 600;
        color: #1e293b;
      }
    }
  }

  .history-details {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px 16px;

    .detail-item {
      display: flex;
      flex-direction: column;
      gap: 2px;

      .label {
        font-size: 12px;
        color: #94a3b8;
      }

      .value {
        font-size: 13px;
        color: #334155;
        font-weight: 500;

        &.price {
          color: #6366f1;
          font-weight: 600;
        }
      }
    }
  }
}

:deep(.el-timeline-item__wrapper) {
  padding-left: 12px;
}
</style>