<template>
  <el-dialog
    v-model="visible"
    :title="isBound ? '解绑店铺' : '绑定店铺'"
    width="520px"
    :close-on-click-modal="false"
    @close="handleClose"
  >
    <div class="unit-info">
      <el-descriptions :column="2" border size="small">
        <el-descriptions-item label="铺位编号">{{ unit?.code }}</el-descriptions-item>
        <el-descriptions-item label="铺位名称">{{ unit?.name }}</el-descriptions-item>
        <el-descriptions-item label="使用面积">{{ unit?.area }} ㎡</el-descriptions-item>
        <el-descriptions-item label="当前状态">
          <el-tag :type="statusTagType(unit?.status)" size="small">{{ statusLabel(unit?.status) }}</el-tag>
        </el-descriptions-item>
      </el-descriptions>
    </div>

    <el-divider v-if="isBound" content-position="left">当前绑定</el-divider>

    <div v-if="isBound" class="bound-info">
      <el-descriptions :column="2" border size="small">
        <el-descriptions-item label="店铺名称">{{ unit?.storeName }}</el-descriptions-item>
        <el-descriptions-item label="业态分类">{{ unit?.storeCategory }}</el-descriptions-item>
        <el-descriptions-item label="月租金">¥{{ unit?.rentAmount?.toLocaleString() }}</el-descriptions-item>
        <el-descriptions-item label="入驻时间">{{ currentHistory?.startDate || '-' }}</el-descriptions-item>
      </el-descriptions>
      <el-alert
        type="warning"
        :closable="false"
        show-icon
        style="margin-top: 16px"
      >
        <template #title>
          解绑后铺位将变为空置状态，当前入驻记录会归档到历史记录中。
        </template>
      </el-alert>
    </div>

    <el-divider v-else content-position="left">绑定店铺</el-divider>

    <el-form
      v-if="!isBound"
      ref="formRef"
      :model="form"
      :rules="formRules"
      label-width="100px"
    >
      <el-form-item label="选择店铺" prop="storeId">
        <el-select
          v-model="form.storeId"
          placeholder="请选择要绑定的店铺"
          filterable
          style="width: 100%"
          @change="handleStoreChange"
        >
          <el-option
            v-for="store in storeOptions"
            :key="store.id"
            :label="`${store.name} (${store.category})`"
            :value="store.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="店铺名称">
        <el-input :value="form.storeName" disabled placeholder="选择店铺后自动填充" />
      </el-form-item>
      <el-form-item label="业态分类">
        <el-input :value="form.storeCategory" disabled placeholder="选择店铺后自动填充" />
      </el-form-item>
      <el-form-item label="月租金" prop="rentAmount">
        <el-input-number
          v-model="form.rentAmount"
          :min="0"
          :max="9999999"
          :precision="2"
          :step="100"
          controls-position="right"
          style="width: 100%"
        />
        <span class="unit-suffix">元/月</span>
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button @click="handleClose">取消</el-button>
      <el-button v-if="isBound" type="danger" @click="handleUnbind">确认解绑</el-button>
      <el-button v-else type="primary" @click="handleBind">确认绑定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import type { ShopUnit } from '@/views/store/data/buildingUnitData'

interface StoreOption {
  id: string
  name: string
  category: string
}

const props = withDefaults(defineProps<{
  modelValue?: boolean
  unit?: ShopUnit | null
}>(), {
  modelValue: false,
  unit: null,
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'submit', data: { storeId: string | null; storeName: string | null; storeCategory: string | null; rentAmount: number }): void
}>()

const visible = ref(props.modelValue)
const formRef = ref<FormInstance>()

const storeOptions: StoreOption[] = [
  { id: 'store-starbucks', name: '星巴克咖啡', category: '咖啡茶饮' },
  { id: 'store-heytea', name: '喜茶', category: '咖啡茶饮' },
  { id: 'store-nayuki', name: '奈雪的茶', category: '咖啡茶饮' },
  { id: 'store-kfc', name: '肯德基', category: '快餐' },
  { id: 'store-mcdonalds', name: '麦当劳', category: '快餐' },
  { id: 'store-burgerking', name: '汉堡王', category: '快餐' },
  { id: 'store-pizza', name: '必胜客欢乐餐厅', category: '餐饮' },
  { id: 'store-haidilao', name: '海底捞火锅', category: '餐饮' },
  { id: 'store-xiaolongkan', name: '小龙坎老火锅', category: '餐饮' },
  { id: 'store-huawei', name: '华为体验店', category: '数码电器' },
  { id: 'store-xiaomi', name: '小米之家', category: '数码电器' },
  { id: 'store-apple', name: 'Apple官方店', category: '数码电器' },
  { id: 'store-uniqlo', name: '优衣库', category: '服饰' },
  { id: 'store-zara', name: 'ZARA', category: '服饰' },
  { id: 'store-nike', name: '耐克', category: '运动服饰' },
  { id: 'store-adidas', name: '阿迪达斯', category: '运动服饰' },
  { id: 'store-lining', name: '李宁', category: '运动服饰' },
  { id: 'store-anta', name: '安踏', category: '运动服饰' },
  { id: 'store-watsons', name: '屈臣氏', category: '美妆个护' },
  { id: 'store-perfectdiary', name: '完美日记', category: '美妆个护' },
  { id: 'store-yonghui', name: '永辉超市', category: '超市' },
  { id: 'store-hema', name: '盒马鲜生', category: '超市' },
  { id: 'store-muji', name: 'MUJI无印良品', category: '生活杂货' },
  { id: 'store-lego', name: '乐高授权店', category: '玩具' },
  { id: 'store-dyson', name: '戴森', category: '数码电器' },
]

const form = reactive({
  storeId: '',
  storeName: '',
  storeCategory: '',
  rentAmount: 0,
})

const formRules: FormRules = {
  storeId: [{ required: true, message: '请选择要绑定的店铺', trigger: 'change' }],
  rentAmount: [{ required: true, message: '请输入月租金', trigger: 'blur' }],
}

const isBound = computed(() => props.unit?.status === 'occupied')

const currentHistory = computed(() => {
  if (!props.unit?.occupancyHistory) return null
  return props.unit.occupancyHistory.find(h => h.status === 'current')
})

watch(() => props.modelValue, (val) => {
  visible.value = val
  if (val) {
    resetForm()
  }
})

watch(visible, (val) => {
  emit('update:modelValue', val)
})

watch(() => props.unit, () => {
  resetForm()
}, { immediate: true })

function resetForm() {
  form.storeId = ''
  form.storeName = ''
  form.storeCategory = ''
  form.rentAmount = props.unit?.rentAmount || 0
  formRef.value?.resetFields()
}

function handleStoreChange(storeId: string) {
  const store = storeOptions.find(s => s.id === storeId)
  if (store) {
    form.storeName = store.name
    form.storeCategory = store.category
  }
}

function statusTagType(status?: string) {
  switch (status) {
    case 'occupied': return 'success'
    case 'vacant': return 'info'
    case 'reserved': return 'warning'
    case 'maintenance': return 'danger'
    default: return 'info'
  }
}

function statusLabel(status?: string) {
  switch (status) {
    case 'occupied': return '已入驻'
    case 'vacant': return '空铺'
    case 'reserved': return '预留'
    case 'maintenance': return '维修中'
    default: return status || '-'
  }
}

function handleClose() {
  visible.value = false
}

function handleBind() {
  formRef.value?.validate((valid) => {
    if (!valid) return
    emit('submit', {
      storeId: form.storeId,
      storeName: form.storeName,
      storeCategory: form.storeCategory,
      rentAmount: form.rentAmount,
    })
  })
}

function handleUnbind() {
  emit('submit', {
    storeId: null,
    storeName: null,
    storeCategory: null,
    rentAmount: 0,
  })
}
</script>

<style scoped lang="scss">
.unit-info {
  margin-bottom: 16px;
}

.bound-info {
  margin-bottom: 8px;
}

.unit-suffix {
  margin-left: 8px;
  color: #909399;
  font-size: 14px;
}
</style>