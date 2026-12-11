<template>
  <div class="scope-picker">
    <!-- 适用业态 -->
    <el-form-item label="适用业态" prop="businessScope.businessType">
      <el-cascader
        v-model="form.businessType"
        :options="categoryCascade"
        :props="cascaderProps"
        placeholder="请选择适用业态（可多选）"
        clearable
        collapse-tags
        collapse-tags-tooltip
        filterable
        style="width: 100%"
      />
    </el-form-item>

    <!-- 适用商业体 -->
    <el-form-item label="适用商业体" prop="businessScope.commercialIds">
      <el-select
        v-model="form.commercialIds"
        multiple
        collapse-tags
        collapse-tags-tooltip
        placeholder="请选择适用商业体"
        clearable
        filterable
        style="width: 100%"
        @change="handleCommercialChange"
      >
        <el-option
          v-for="c in commercialList"
          :key="c.id"
          :label="c.name"
          :value="c.id"
        />
      </el-select>
    </el-form-item>

    <!-- 适用店铺 -->
    <el-form-item label="适用店铺" prop="businessScope.shopType">
      <el-radio-group v-model="form.shopType">
        <el-radio-button label="全部店铺" />
        <el-radio-button label="指定店铺" />
      </el-radio-group>
    </el-form-item>

    <el-form-item v-if="form.shopType === '指定店铺'" label="">
      <el-select
        v-model="form.selectedShops"
        multiple
        collapse-tags
        collapse-tags-tooltip
        placeholder="请选择该商业体下的门店"
        clearable
        filterable
        style="width: 100%"
      >
        <el-option
          v-for="s in availableShops"
          :key="s.id"
          :label="`${s.name}（${s.biz}）`"
          :value="s.id"
        />
      </el-select>
      <span class="form-tip tips">已选 {{ form.selectedShops.length }} 家门店</span>
    </el-form-item>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import {
  commercialList,
  getCategoryCascade,
  getShopsByCommercialIds,
  type IShopItem,
} from '@/utils/businessScope'

interface ScopeModel {
  businessType: number[]
  commercialIds: string[]
  shopType: '全部店铺' | '指定店铺'
  selectedShops: string[]
}

defineOptions({ name: 'ScopePicker' })

const props = defineProps<{
  modelValue?: Partial<ScopeModel>
}>()
const emit = defineEmits<{
  (e: 'update:modelValue', value: any): void
  (e: 'change', value: any): void
}>()

const categoryCascade = getCategoryCascade()
const cascaderProps = {
  multiple: true as boolean,
  emitPath: false as boolean,
  checkStrictly: true as boolean,
}

const form = reactive<ScopeModel>({
  businessType: props.modelValue?.businessType ?? [],
  commercialIds: props.modelValue?.commercialIds ?? [],
  shopType: props.modelValue?.shopType ?? '全部店铺',
  selectedShops: props.modelValue?.selectedShops ?? [],
})

/** 所选商业体下的可用门店（合并去重） */
const availableShops = computed<IShopItem[]>(() => getShopsByCommercialIds(form.commercialIds))

/** 商业体变化时：清空失效的门店 */
function handleCommercialChange() {
  const validShops = availableShops.value.map((s) => s.id)
  form.selectedShops = form.selectedShops.filter((id) => validShops.includes(id))
  push()
}

function push() {
  const val = { ...form }
  emit('update:modelValue', val)
  emit('change', val)
}

watch(form, push, { deep: true })

// 防止 setter 型循环：父组件回写时同步
watch(
  () => props.modelValue,
  (v) => {
    if (!v) return
    form.businessType = v.businessType ?? form.businessType
    form.commercialIds = v.commercialIds ?? form.commercialIds
    form.shopType = v.shopType ?? form.shopType
    form.selectedShops = v.selectedShops ?? form.selectedShops
  },
  { deep: true },
)
</script>

<style scoped>
.tips {
  display: block;
  margin-top: 4px;
  font-size: 12px;
  color: #94a3b8;
}
</style>