<template>
  <div class="biz-cat-picker">
    <el-popover
      v-model:visible="visible"
      placement="bottom-start"
      :width="420"
      trigger="manual"
      popper-class="biz-cat-picker-popover"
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

      <div class="bc-body">
        <el-input v-model="keyword" placeholder="搜索业态分类" size="small" clearable>
          <template #prefix><el-icon><Search /></el-icon></template>
        </el-input>

        <div class="bc-actions" v-if="multiple">
          <el-button link type="primary" size="small" @click="selectAll">全选</el-button>
          <el-button link size="small" @click="clearAll">取消全选</el-button>
          <span class="bc-count">已选 {{ temp.length }} 项</span>
        </div>

        <!-- 分类树 -->
        <div class="bc-tree">
          <template v-for="node in filteredTree" :key="node.id">
            <div class="bc-group">
              <div class="bc-group-title">{{ node.name }}</div>
              <el-checkbox
                v-for="leaf in node.children || []"
                :key="leaf.id"
                :model-value="isChecked(leaf.id)"
                :label="leaf.name"
                @change="(v) => toggle(leaf.id, v as boolean)"
              />
            </div>
          </template>
          <el-empty v-if="filteredTree.length === 0" description="无匹配分类" :image-size="60" />
        </div>

        <div class="bc-footer">
          <el-button size="small" @click="visible = false">取消</el-button>
          <el-button size="small" type="primary" @click="confirm">确定</el-button>
        </div>
      </div>
    </el-popover>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowDown, Search } from '@element-plus/icons-vue'
import { businessCategoryData, type CategoryNode } from '@/views/store/data/businessCategoryData'

const props = withDefaults(
  defineProps<{
    modelValue: number[] | number
    placeholder?: string
    multiple?: boolean
  }>(),
  { placeholder: '请选择业态分类', multiple: true },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: number[] | number): void
  (e: 'change', value: number[] | number): void
}>()

const visible = ref(false)
const keyword = ref('')
const temp = ref<number[]>([])

/** 顶层分类（含二级叶子） */
const topLevel = computed(() => businessCategoryData)

const filteredTree = computed(() => {
  const kw = keyword.value?.toLowerCase() || ''
  return topLevel.value
    .map((node) => {
      const children = (node.children || []).filter((c) =>
        !kw || c.name.toLowerCase().includes(kw) || node.name.toLowerCase().includes(kw),
      )
      return { ...node, children }
    })
    .filter((node) => (node.children || []).length > 0 || node.name.toLowerCase().includes(kw))
})

const displayText = computed(() => {
  const ids = props.multiple ? (props.modelValue as number[]) : [props.modelValue as number]
  if (!ids.length || (ids.length === 1 && ids[0] == null)) return props.placeholder
  const names: string[] = []
  for (const id of ids) {
    const hit = findName(topLevel.value, id)
    if (hit) names.push(hit)
  }
  return names.length > 3 ? `${names.slice(0, 3).join('、')} 等${names.length}项` : names.join('、')
})

function findName(nodes: CategoryNode[], id: number): string | undefined {
  for (const n of nodes) {
    if (n.id === id) return n.name
    const inChild = findName(n.children || [], id)
    if (inChild) return inChild
  }
  return undefined
}

function isChecked(id: number): boolean {
  return temp.value.includes(id)
}

function toggle(id: number, checked: boolean): void {
  if (props.multiple) {
    temp.value = checked ? [...temp.value, id] : temp.value.filter((x) => x !== id)
  } else {
    temp.value = checked ? [id] : []
  }
}

function selectAll(): void {
  const all: number[] = []
  const walk = (nodes: CategoryNode[]) => {
    nodes.forEach((n) => {
      if (n.children && n.children.length) walk(n.children)
      else all.push(n.id)
    })
  }
  walk(filteredTree.value)
  temp.value = Array.from(new Set([...temp.value, ...all]))
}

function clearAll(): void {
  temp.value = []
  emitValue([])
}

function togglePopover(): void {
  visible.value = !visible.value
}

function onShow(): void {
  temp.value = props.multiple
    ? [...(props.modelValue as number[])]
    : props.modelValue != null
      ? [props.modelValue as number]
      : []
}

function emitValue(v: number[]): void {
  emit('update:modelValue', props.multiple ? v : v[0])
  emit('change', props.multiple ? v : v[0])
}

function confirm(): void {
  visible.value = false
  emitValue(temp.value)
}
</script>

<style scoped>
.biz-cat-picker {
  width: 100%;
}
.picker-caret {
  cursor: pointer;
  color: #94a3b8;
}
.bc-body {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.bc-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
.bc-count {
  margin-left: auto;
  font-size: 12px;
  color: #94a3b8;
}
.bc-tree {
  max-height: 260px;
  overflow-y: auto;
  border: 1px solid #f1f5f9;
  border-radius: 8px;
  padding: 8px;
  background: #fafbfc;
}
.bc-group {
  margin-bottom: 8px;
}
.bc-group-title {
  font-size: 12px;
  font-weight: 600;
  color: #6366f1;
  margin-bottom: 4px;
}
.bc-group :deep(.el-checkbox) {
  display: block;
  height: 26px;
  margin-left: 16px;
  margin-right: 0;
}
.bc-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
</style>
