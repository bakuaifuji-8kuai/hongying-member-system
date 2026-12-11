<template>
  <div class="coupon-selector-modal">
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
      width="720px"
      destroy-on-close
      @close="close"
    >
      <!-- 过滤区 -->
      <div class="cs-filter">
        <el-input v-model="keyword" placeholder="搜索券名称" size="small" clearable style="width: 200px">
          <template #prefix><el-icon><Search /></el-icon></template>
        </el-input>
        <el-select v-model="typeFilter" placeholder="券类型" size="small" clearable style="width: 130px">
          <el-option v-for="t in couponTypes" :key="t" :label="t" :value="t" />
        </el-select>
        <el-select v-model="statusFilter" placeholder="状态" size="small" clearable style="width: 120px">
          <el-option label="上架" value="上架" />
          <el-option label="下架" value="下架" />
        </el-select>
        <el-button size="small" type="primary" link @click="resetFilter">重置</el-button>
        <span class="cs-selected">已选 {{ temp.length }} 张</span>
      </div>

      <!-- 券列表 -->
      <el-table :data="filteredList" height="360" border stripe>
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
        <el-table-column prop="name" label="券名称" min-width="180" show-overflow-tooltip />
        <el-table-column prop="type" label="类型" width="90">
          <template #default="{ row }">
            <el-tag size="small" effect="plain">{{ row.type }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="面额" width="120">
          <template #default="{ row }">
            <template v-if="row.type === '折扣券'">{{ Math.round(row.value * 100) / 10 }}折</template>
            <template v-else-if="row.threshold > 0">满{{ row.threshold }}减{{ row.value }}</template>
            <template v-else>{{ row.value }}元无门槛</template>
          </template>
        </el-table-column>
        <el-table-column prop="scope" label="适用范围" width="110" show-overflow-tooltip />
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
import { DATASETS } from '@/utils/demoData'

interface CouponItem {
  id: string
  name: string
  type: string
  value: number
  threshold: number
  scope: string
  stock?: number
  remainCount?: number
  startDate?: string
  endDate?: string
  status: string
  issuer?: string
}

const props = withDefaults(
  defineProps<{
    modelValue: string[] | string
    placeholder?: string
    multiple?: boolean
    title?: string
  }>(),
  { placeholder: '请选择优惠券', multiple: true, title: '选择优惠券' },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string[] | string): void
  (e: 'change', value: string[] | string): void
}>()

const visible = ref(false)
const keyword = ref('')
const typeFilter = ref('')
const statusFilter = ref('')
const temp = ref<string[]>([])

/** 从 localStorage 优先读取，其次 demoData */
function loadCoupons(): CouponItem[] {
  try {
    const raw = localStorage.getItem('lw_coupons')
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length) return parsed
    }
  } catch {
    /* ignore */
  }
  return (DATASETS.coupons || []) as unknown as CouponItem[]
}

const couponTypes = computed(() => Array.from(new Set(loadCoupons().map((c) => c.type))))

const filteredList = computed(() => {
  let list = loadCoupons()
  if (typeFilter.value) list = list.filter((c) => c.type === typeFilter.value)
  if (statusFilter.value) list = list.filter((c) => c.status === statusFilter.value)
  if (keyword.value) {
    const kw = keyword.value.toLowerCase()
    list = list.filter((c) => c.name.toLowerCase().includes(kw))
  }
  return list
})

const allChecked = computed(() => filteredList.value.length > 0 && filteredList.value.every((c) => temp.value.includes(c.id)))
const indeterminate = computed(() => !allChecked.value && filteredList.value.some((c) => temp.value.includes(c.id)))

const displayText = computed(() => {
  const ids = props.multiple ? (props.modelValue as string[]) : [props.modelValue as string]
  if (!ids.length || (ids.length === 1 && !ids[0])) return props.placeholder
  const names = ids.map((id) => loadCoupons().find((c) => c.id === id)?.name || id)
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
  typeFilter.value = ''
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
.coupon-selector-modal {
  width: 100%;
}
.pick-icon {
  cursor: pointer;
  color: #94a3b8;
}
.cs-filter {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}
.cs-selected {
  margin-left: auto;
  font-size: 12px;
  color: #94a3b8;
}
</style>
