<template>
  <div class="parking-coupon-modal">
    <el-input
      :model-value="displayText"
      :placeholder="placeholder"
      readonly
      @click.stop="open"
    >
      <template #suffix>
        <el-icon class="pick-icon"><Select /></el-icon>
      </template>
    </el-input>

    <el-dialog
      :model-value="visible"
      :title="title"
      width="680px"
      destroy-on-close
      @close="close"
    >
      <div class="pc-filter">
        <el-input v-model="keyword" placeholder="搜索停车券名称" size="small" clearable style="width: 220px">
          <template #prefix><el-icon><Search /></el-icon></template>
        </el-input>
        <el-select v-model="statusFilter" placeholder="状态" size="small" clearable style="width: 120px">
          <el-option label="上架" value="上架" />
          <el-option label="下架" value="下架" />
        </el-select>
        <el-button size="small" type="primary" link @click="resetFilter">重置</el-button>
        <span class="pc-selected">已选 {{ temp.length }} 张</span>
      </div>

      <el-table :data="filteredList" height="340" border stripe>
        <el-table-column width="46" align="center">
          <template #header>
            <el-checkbox
              :model-value="allChecked"
              :indeterminate="indeterminate"
              @change="(v) => toggleAll(v as boolean)"
            />
          </template>
          <template #default="{ row }">
            <el-checkbox
              :model-value="temp.includes(row.id)"
              @change="(v) => toggle(row.id, v as boolean)"
            />
          </template>
        </el-table-column>
        <el-table-column prop="name" label="停车券名称" min-width="190" show-overflow-tooltip />
        <el-table-column label="免费时长" width="110">
          <template #default="{ row }">{{ row.duration }} 小时</template>
        </el-table-column>
        <el-table-column label="积分互斥" width="110" align="center">
          <template #default="{ row }">
            <el-tag :type="row.mutexWithPoints ? 'danger' : 'success'" size="small">
              {{ row.mutexWithPoints ? '不可同用' : '可同用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="有效期" width="170">
          <template #default="{ row }">{{ row.startDate }} ~ {{ row.endDate }}</template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="80" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === '上架' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
      </el-table>

      <template #footer>
        <el-button @click="close">取消</el-button>
        <el-button type="primary" @click="confirm">确定（{{ temp.length }}）</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Search, Select } from '@element-plus/icons-vue'

export interface ParkingCouponItem {
  id: string
  name: string
  duration: number
  /** 是否与积分互斥 */
  mutexWithPoints: boolean
  startDate?: string
  endDate?: string
  status: string
}

/** 停车券默认库（与运营-停车券管理数据一致） */
const DEFAULT_PARKING_COUPONS: ParkingCouponItem[] = [
  { id: 'P001', name: '免费停车2小时券', duration: 2, mutexWithPoints: false, startDate: '2026-01-01', endDate: '2026-12-31', status: '上架' },
  { id: 'P002', name: '免费停车4小时券', duration: 4, mutexWithPoints: false, startDate: '2026-01-01', endDate: '2026-12-31', status: '上架' },
  { id: 'P003', name: '免费停车1小时券', duration: 1, mutexWithPoints: true, startDate: '2026-06-01', endDate: '2026-12-31', status: '上架' },
  { id: 'P004', name: '全天免费停车券', duration: 24, mutexWithPoints: true, startDate: '2026-03-01', endDate: '2026-09-30', status: '上架' },
  { id: 'P005', name: '周末免费停车券', duration: 3, mutexWithPoints: false, startDate: '2026-05-01', endDate: '2026-12-31', status: '下架' },
]

const props = withDefaults(
  defineProps<{
    modelValue: string[] | string
    placeholder?: string
    multiple?: boolean
    title?: string
  }>(),
  { placeholder: '请选择停车券', multiple: true, title: '选择停车券' },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string[] | string): void
  (e: 'change', value: string[] | string): void
}>()

const visible = ref(false)
const keyword = ref('')
const statusFilter = ref('')
const temp = ref<string[]>([])

function loadList(): ParkingCouponItem[] {
  try {
    const raw = localStorage.getItem('lw_parkingCoupons')
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length) return parsed
    }
  } catch {
    /* ignore */
  }
  return DEFAULT_PARKING_COUPONS
}

const filteredList = computed(() => {
  let list = loadList()
  if (statusFilter.value) list = list.filter((c) => c.status === statusFilter.value)
  if (keyword.value) list = list.filter((c) => c.name.includes(keyword.value))
  return list
})

const allChecked = computed(() => filteredList.value.length > 0 && filteredList.value.every((c) => temp.value.includes(c.id)))
const indeterminate = computed(() => !allChecked.value && filteredList.value.some((c) => temp.value.includes(c.id)))

const displayText = computed(() => {
  const ids = props.multiple ? (props.modelValue as string[]) : [props.modelValue as string]
  if (!ids.length || (ids.length === 1 && !ids[0])) return props.placeholder
  const names = ids.map((id) => loadList().find((c) => c.id === id)?.name || id)
  return names.length > 2 ? `${names.slice(0, 2).join('、')} 等${names.length}张` : names.join('、')
})

function open(): void {
  temp.value = props.multiple ? [...(props.modelValue as string[])] : props.modelValue ? [props.modelValue as string] : []
  visible.value = true
}

function close(): void {
  visible.value = false
}

function toggle(id: string, checked: boolean): void {
  if (props.multiple) {
    temp.value = checked ? [...temp.value, id] : temp.value.filter((x) => x !== id)
  } else {
    temp.value = checked ? [id] : []
  }
}

function toggleAll(checked: boolean): void {
  const ids = filteredList.value.map((c) => c.id)
  if (props.multiple) {
    temp.value = checked ? Array.from(new Set([...temp.value, ...ids])) : temp.value.filter((x) => !ids.includes(x))
  }
}

function resetFilter(): void {
  keyword.value = ''
  statusFilter.value = ''
}

function emitValue(v: string[]): void {
  emit('update:modelValue', props.multiple ? v : v[0])
  emit('change', props.multiple ? v : v[0])
}

function confirm(): void {
  visible.value = false
  emitValue(temp.value)
}
</script>

<style scoped>
.parking-coupon-modal {
  width: 100%;
}
.pick-icon {
  cursor: pointer;
  color: #94a3b8;
}
.pc-filter {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}
.pc-selected {
  margin-left: auto;
  font-size: 12px;
  color: #94a3b8;
}
</style>
