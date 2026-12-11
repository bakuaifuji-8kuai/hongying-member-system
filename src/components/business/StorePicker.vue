<template>
  <div class="store-picker">
    <el-popover
      v-model:visible="visible"
      placement="bottom-start"
      :width="420"
      trigger="manual"
      popper-class="store-picker-popover"
      @show="onShow"
    >
      <template #reference>
        <el-input
          :model-value="displayText"
          :placeholder="placeholder"
          readonly
          clearable
          @clear="clearAll"
          @click.stop="togglePopover"
        >
          <template #suffix>
            <el-icon class="picker-caret"><ArrowDown /></el-icon>
          </template>
        </el-input>
      </template>

      <div class="sp-body">
        <!-- 搜索 + 商业体筛选 -->
        <div class="sp-toolbar">
          <el-input v-model="keyword" placeholder="搜索店铺名称" size="small" clearable>
            <template #prefix><el-icon><Search /></el-icon></template>
          </el-input>
          <el-select v-model="bizFilter" size="small" placeholder="商业体" clearable style="width: 110px">
            <el-option v-for="b in BIZ_LIST" :key="b" :label="b" :value="b" />
          </el-select>
        </div>

        <!-- 全选/取消全选 -->
        <div class="sp-actions">
          <el-button link type="primary" size="small" @click="selectAll">全选</el-button>
          <el-button link size="small" @click="clearAll">取消全选</el-button>
          <span class="sp-count">已选 {{ modelValue.length }} / {{ filteredStores.length }}</span>
        </div>

        <!-- 店铺列表 -->
        <div class="sp-list">
          <el-checkbox
            v-for="s in filteredStores"
            :key="s.id"
            :model-value="isChecked(s.id)"
            :label="`${s.name}（${s.biz}）`"
            @change="(v) => toggleStore(s.id, v as boolean)"
          />
        </div>

        <div class="sp-footer">
          <el-button size="small" @click="visible = false">取消</el-button>
          <el-button size="small" type="primary" @click="confirm">确定</el-button>
        </div>
      </div>
    </el-popover>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { ArrowDown, Search } from '@element-plus/icons-vue'
import { storeList, getStoreList, BIZ_LIST, type IStoreItem } from '@/utils/storeData'

const props = withDefaults(
  defineProps<{
    modelValue: string[]
    placeholder?: string
    biz?: string
  }>(),
  { placeholder: '请选择店铺', biz: '' },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string[]): void
  (e: 'change', value: string[]): void
}>()

const visible = ref(false)
const keyword = ref('')
const bizFilter = ref('')
const temp = ref<string[]>([])

const sources = computed(() => (props.biz ? getStoreList(props.biz) : storeList))

const filteredStores = computed(() => {
  let list = sources.value
  if (bizFilter.value) list = list.filter((s) => s.biz === bizFilter.value)
  if (keyword.value) {
    const kw = keyword.value.toLowerCase()
    list = list.filter(
      (s) => s.name.toLowerCase().includes(kw) || s.biz.toLowerCase().includes(kw),
    )
  }
  return list
})

const displayText = computed(() => {
  if (!props.modelValue.length) return props.placeholder
  if (props.modelValue.length === sources.value.length) return '全部店铺'
  const names = props.modelValue.map((id) => {
    const s = storeList.find((x) => x.id === id)
    return s ? s.name : id
  })
  return names.length > 3 ? `${names.slice(0, 3).join('、')} 等${names.length}家` : names.join('、')
})

function isChecked(id: string): boolean {
  return temp.value.includes(id)
}

function toggleStore(id: string, checked: boolean): void {
  if (checked) {
    if (!temp.value.includes(id)) temp.value.push(id)
  } else {
    temp.value = temp.value.filter((x) => x !== id)
  }
}

function selectAll(): void {
  const all = filteredStores.value.map((s: IStoreItem) => s.id)
  temp.value = Array.from(new Set([...temp.value, ...all]))
}

function clearAll(): void {
  temp.value = []
  emit('update:modelValue', [])
  emit('change', [])
}

function togglePopover(): void {
  visible.value = !visible.value
}

function onShow(): void {
  temp.value = [...props.modelValue]
}

function confirm(): void {
  visible.value = false
  emit('update:modelValue', temp.value)
  emit('change', temp.value)
}
</script>

<style scoped>
.store-picker {
  width: 100%;
}
.picker-caret {
  cursor: pointer;
  color: #94a3b8;
}
.sp-body {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.sp-toolbar {
  display: flex;
  gap: 8px;
}
.sp-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
.sp-count {
  margin-left: auto;
  font-size: 12px;
  color: #94a3b8;
}
.sp-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-height: 240px;
  overflow-y: auto;
  border: 1px solid #f1f5f9;
  border-radius: 8px;
  padding: 8px;
  background: #fafbfc;
}
.sp-list :deep(.el-checkbox) {
  height: 26px;
  margin-right: 0;
}
.sp-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 4px;
}
</style>
