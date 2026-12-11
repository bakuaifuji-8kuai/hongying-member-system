<template>
  <div class="page-container">
    <el-page-header icon="ArrowLeft" content="积分商品管理" class="page-header" @back="handleBack" />

    <div class="create-form">
      <div class="form-section">
        <div class="section-title">基础信息</div>
        <el-form :model="form" :rules="rules" ref="formRef" label-width="120px" label-position="right">
          <el-form-item label="礼品类型" prop="type">
            <el-radio-group v-model="form.type" @change="handleTypeChange">
              <el-radio-button label="实物" />
              <el-radio-button label="优惠券" />
              <el-radio-button label="停车券" />
            </el-radio-group>
          </el-form-item>
          <el-form-item label="关联{{ form.type === '实物' ? '商品' : '券' }}" prop="relatedId">
            <el-button type="primary" link @click="handleSelectItem">选择{{ form.type === '实物' ? '商品' : '券' }}</el-button>
            <span v-if="form.relatedName" class="form-tip">已选择：{{ form.relatedName }}</span>
            <span v-else class="form-tip">未选择</span>
          </el-form-item>
          <el-form-item label="礼品名称" prop="name">
            <el-input v-model="form.name" placeholder="请输入礼品名称" style="width: 400px" maxlength="30" show-word-limit />
          </el-form-item>
          <el-form-item label="主图" prop="image">
            <el-upload
              class="image-uploader"
              :auto-upload="false"
              :show-file-list="false"
              :on-change="handleImageChange"
              :limit="1"
            >
              <img v-if="form.image" :src="form.image" class="image-preview" />
              <el-icon v-else class="uploader-icon"><Plus /></el-icon>
            </el-upload>
            <div class="upload-tip">建议尺寸 400*400px，支持 JPG/PNG，大小不超过 2M</div>
          </el-form-item>
          <el-form-item label="多图轮播">
            <el-upload
              class="image-uploader-list"
              :auto-upload="false"
              :show-file-list="true"
              :on-change="handleSwiperChange"
              :on-remove="handleSwiperRemove"
              :file-list="swiperList"
              list-type="picture"
              :limit="5"
            >
              <el-icon><Plus /></el-icon>
            </el-upload>
          </el-form-item>
          <el-form-item label="兑换说明">
            <el-input v-model="form.description" type="textarea" :rows="3" placeholder="请输入兑换说明" style="width: 500px" maxlength="200" show-word-limit />
          </el-form-item>
          <el-form-item label="详情描述">
            <div class="rich-editor-placeholder">
              <el-input v-model="form.detail" type="textarea" :rows="5" placeholder="请输入礼品详情（支持富文本）" style="width: 600px" />
              <div class="editor-tip">提示：此处可对接富文本编辑器，支持图文混排</div>
            </div>
          </el-form-item>
          <el-form-item label="排序">
            <el-input-number v-model="form.sort" :min="0" :max="9999" />
          </el-form-item>
          <el-form-item label="状态">
            <el-switch v-model="form.enabled" active-text="启用" inactive-text="禁用" />
          </el-form-item>
        </el-form>
      </div>

      <div class="form-section">
        <div class="section-title">兑换规则</div>
        <el-form :model="form" label-width="120px" label-position="right">
          <el-form-item label="兑换模式">
            <el-radio-group v-model="form.exchangeMode" @change="handleModeChange">
              <el-radio-button label="纯积分" />
              <el-radio-button label="积分+现金" />
            </el-radio-group>
          </el-form-item>
          <el-form-item label="所需积分" required>
            <el-input-number v-model="form.points" :min="1" :max="999999" :controls="false" style="width: 200px" />
            <span class="unit">积分</span>
          </el-form-item>
          <el-form-item v-if="form.exchangeMode === '积分+现金'" label="应付现金" required>
            <el-input-number v-model="form.cashAmount" :min="0.01" :max="99999" :precision="2" :controls="false" style="width: 200px" />
            <span class="unit">元</span>
          </el-form-item>
          <el-form-item label="总库存" required>
            <el-input-number v-model="form.stock" :min="0" :max="9999999" :controls="false" style="width: 200px" />
            <span class="unit">件</span>
          </el-form-item>
          <el-form-item label="每人每日限购">
            <el-input-number v-model="form.dailyLimit" :min="0" :max="999" :controls="false" style="width: 200px" />
            <span class="unit">件（0表示不限）</span>
          </el-form-item>
          <el-form-item label="每人总限购">
            <el-input-number v-model="form.totalLimit" :min="0" :max="9999" :controls="false" style="width: 200px" />
            <span class="unit">件（0表示不限）</span>
          </el-form-item>
        </el-form>
      </div>

      <div class="form-section">
        <div class="section-title">规格管理</div>
        <div class="spec-toolbar">
          <span class="spec-tip">可添加不同规格（如颜色/尺码），每个规格支持独立的积分、现金和库存设置</span>
          <el-button type="primary" link @click="addSpec">
            <el-icon><Plus /></el-icon>添加规格
          </el-button>
        </div>
        <el-table :data="specs" border size="small" empty-text="暂无规格，请点击上方添加规格">
          <el-table-column label="规格名称" width="200">
            <template #default="{ row }">
              <el-input v-model="row.name" placeholder="如：红色 / XL" size="small" />
            </template>
          </el-table-column>
          <el-table-column label="所需积分" width="160">
            <template #default="{ row }">
              <el-input-number v-model="row.points" :min="0" :controls="false" size="small" style="width: 120px" />
            </template>
          </el-table-column>
          <el-table-column label="应付现金(元)" width="160">
            <template #default="{ row }">
              <el-input-number v-model="row.cashAmount" :min="0" :precision="2" :controls="false" size="small" style="width: 120px" />
            </template>
          </el-table-column>
          <el-table-column label="库存(件)" width="160">
            <template #default="{ row }">
              <el-input-number v-model="row.stock" :min="0" :controls="false" size="small" style="width: 120px" />
            </template>
          </el-table-column>
          <el-table-column label="操作" width="80" align="center">
            <template #default="{ row }">
              <el-button type="danger" link size="small" @click="removeSpec(row.id)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <div class="form-section">
        <div class="section-title">提货方式</div>
        <el-form :model="form" label-width="120px" label-position="right">
          <el-form-item label="提货方式">
            <el-radio-group v-model="form.deliveryType">
              <el-radio-button label="邮寄" />
              <el-radio-button label="自提" />
              <el-radio-button label="两者" />
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="form.deliveryType === '自提' || form.deliveryType === '两者'" label="自提门店">
            <el-select v-model="form.pickupStores" multiple placeholder="请选择自提门店" style="width: 500px">
              <el-option v-for="store in storeOptions" :key="store.id" :label="store.name" :value="store.id" />
            </el-select>
          </el-form-item>
          <el-form-item v-if="form.deliveryType === '自提' || form.deliveryType === '两者'" label="自提有效期">
            <el-input-number v-model="form.pickupDays" :min="1" :max="365" :controls="false" style="width: 200px" />
            <span class="unit">天</span>
          </el-form-item>
        </el-form>
      </div>

      <div v-if="form.type === '优惠券' || form.type === '停车券'" class="form-section">
        <div class="section-title">券专属配置</div>
        <el-form :model="form" label-width="120px" label-position="right">
          <el-form-item label="发放券张数" required>
            <el-input-number v-model="form.couponCount" :min="1" :max="10" :controls="false" style="width: 200px" />
            <span class="unit">张 / 每次兑换</span>
          </el-form-item>
          <el-form-item label="券有效期规则">
            <el-radio-group v-model="form.couponValidType">
              <el-radio-button label="固定日期" />
              <el-radio-button label="领取后N天有效" />
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="form.couponValidType === '领取后N天有效'" label="有效天数">
            <el-input-number v-model="form.couponValidDays" :min="1" :max="365" :controls="false" style="width: 200px" />
            <span class="unit">天</span>
          </el-form-item>
          <el-form-item v-else label="有效期">
            <el-date-picker v-model="form.couponValidRange" type="daterange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" style="width: 400px" />
          </el-form-item>
        </el-form>
      </div>

      <div class="form-footer">
        <el-button type="primary" :loading="saving" @click="handleSave">保存</el-button>
        <el-button @click="handleBack">取消</el-button>
      </div>
    </div>

    <el-dialog v-model="selectDialogVisible" :title="`选择${form.type === '实物' ? '商品' : '券'}`" width="800px">
      <div class="select-filter">
        <el-input v-model="selectKeyword" :placeholder="`搜索${form.type === '实物' ? '商品' : '券'}名称或编码`" style="width: 280px" clearable />
        <el-tag v-if="form.type" class="filter-tag">当前类型：{{ form.type }}</el-tag>
      </div>
      <el-table :data="filteredSelectList" highlight-current-row @current-change="handleSelectRow" v-loading="selectLoading">
        <el-table-column prop="code" label="编码" width="120" />
        <el-table-column prop="name" label="名称" min-width="160" show-overflow-tooltip />
        <el-table-column label="类型" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getSelectTypeTag(row.type)" size="small">{{ row.type }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="points" label="积分值" width="100" align="right">
          <template #default="{ row }">
            <span class="points-value">{{ row.points }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="stock" label="库存" width="80" align="center" />
        <el-table-column prop="desc" label="描述" min-width="160" show-overflow-tooltip />
      </el-table>
      <template #footer>
        <el-button @click="selectDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmSelect">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'

interface GoodsSpec {
  id: string
  name: string
  points: number
  cashAmount: number
  stock: number
}

const STORAGE_KEY = 'pointGoods'

const router = useRouter()
const route = useRoute()

const formRef = ref<FormInstance>()
const saving = ref(false)
const isEdit = computed(() => !!route.query.id)

const form = reactive({
  type: '实物',
  relatedId: 0 as number | string,
  relatedName: '',
  name: '',
  image: '',
  description: '',
  detail: '',
  sort: 0,
  enabled: true,
  exchangeMode: '纯积分',
  points: 500,
  cashAmount: 0,
  stock: 100,
  dailyLimit: 0,
  totalLimit: 0,
  deliveryType: '邮寄',
  pickupStores: [] as string[],
  pickupDays: 7,
  couponCount: 1,
  couponValidType: '领取后N天有效',
  couponValidDays: 30,
  couponValidRange: [] as string[],
})

const specs = ref<GoodsSpec[]>([])

const rules: FormRules = {
  type: [{ required: true, message: '请选择礼品类型', trigger: 'change' }],
  relatedId: [{ required: true, message: '请选择关联商品/券', trigger: 'change' }],
  name: [{ required: true, message: '请输入礼品名称', trigger: 'blur' }],
  image: [{ required: true, message: '请上传主图', trigger: 'change' }],
}

const storeOptions = ref([
  { id: 's1', name: '洋湖水街-瑞幸咖啡' },
  { id: 's2', name: '洋湖水街-麦当劳' },
  { id: 's3', name: '洋湖水街-罗森' },
  { id: 's4', name: '洋湖水街(广州天河店)' },
])

const swiperList = ref<any[]>([])

const selectDialogVisible = ref(false)
const selectKeyword = ref('')
const selectLoading = ref(false)

const selectList = ref([
  { code: 'SP001', name: '星巴克中杯咖啡', type: '实物', points: 500, stock: 200, desc: '中杯，可选多种口味' },
  { code: 'SP002', name: '品牌抱枕', type: '实物', points: 800, stock: 50, desc: '45*45cm，多色可选' },
  { code: 'SP003', name: '限量版马克杯', type: '实物', points: 1500, stock: 10, desc: '陶瓷材质，350ml' },
  { code: 'SP004', name: '蓝牙无线耳机', type: '实物', points: 3000, stock: 30, desc: '主动降噪，续航24小时' },
  { code: 'SP005', name: '保温杯', type: '实物', points: 600, stock: 100, desc: '316不锈钢，500ml' },
  { code: 'C001', name: '超市满200减30券', type: '优惠券', points: 800, stock: 800, desc: '超市全场通用，满200元可用' },
  { code: 'C002', name: '50元全场通用券', type: '优惠券', points: 1000, stock: 500, desc: '全场品类通用，无门槛' },
  { code: 'C003', name: '100元品类券(服装)', type: '优惠券', points: 2000, stock: 200, desc: '服装品类专用，满300可用' },
  { code: 'C004', name: '餐饮5折券', type: '优惠券', points: 1200, stock: 300, desc: '餐饮门店5折优惠' },
  { code: 'C005', name: '美容体验券', type: '优惠券', points: 1500, stock: 150, desc: '美容项目体验一次' },
  { code: 'P001', name: '2小时免费停车券', type: '停车券', points: 300, stock: 1000, desc: '适用于全部门店停车场' },
  { code: 'P002', name: '5小时停车券', type: '停车券', points: 500, stock: 500, desc: '适用于全部门店停车场' },
  { code: 'P003', name: '全天停车券', type: '停车券', points: 800, stock: 300, desc: '24小时内不限次进出' },
])

const filteredSelectList = computed(() => {
  let list = selectList.value
  list = list.filter(i => i.type === form.type)
  if (selectKeyword.value) {
    const kw = selectKeyword.value.toLowerCase()
    list = list.filter(i => i.name.toLowerCase().includes(kw) || i.code.toLowerCase().includes(kw))
  }
  return list
})

let tempSelectedRow: any = null

function getSelectTypeTag(type: string) {
  const map: Record<string, string> = { '实物': '', '优惠券': 'success', '停车券': 'warning' }
  return map[type] || ''
}

function handleTypeChange() {
  form.relatedId = 0
  form.relatedName = ''
  specs.value = []
}

function handleModeChange() {
  if (form.exchangeMode === '纯积分') {
    form.cashAmount = 0
  }
}

function addSpec() {
  specs.value.push({
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name: `规格${specs.value.length + 1}`,
    points: form.points,
    cashAmount: form.cashAmount,
    stock: form.stock,
  })
}

function removeSpec(id: string) {
  specs.value = specs.value.filter(s => s.id !== id)
}

function handleSelectItem() {
  selectKeyword.value = ''
  tempSelectedRow = null
  selectDialogVisible.value = true
}

function handleSelectRow(row: any) {
  tempSelectedRow = row
}

function confirmSelect() {
  if (!tempSelectedRow) {
    ElMessage.warning('请选择一项')
    return
  }
  form.relatedId = tempSelectedRow.code
  form.relatedName = tempSelectedRow.name
  if (!form.name) form.name = tempSelectedRow.name

  if (form.type === '优惠券' || form.type === '停车券') {
    autoFillCouponDefaults(tempSelectedRow)
  }

  selectDialogVisible.value = false
}

function autoFillCouponDefaults(item: any) {
  form.couponCount = 1
  form.couponValidType = '领取后N天有效'
  form.couponValidDays = 30

  if (form.type === '停车券') {
    form.couponValidDays = 7
    form.couponCount = 1
  }

  if (item.points) {
    form.points = item.points
  }
  if (item.stock && !form.stock) {
    form.stock = item.stock
  }
}

function handleImageChange(file: any) {
  if (file.raw) {
    const reader = new FileReader()
    reader.onload = (e) => { form.image = e.target?.result as string }
    reader.readAsDataURL(file.raw)
  }
}

function handleSwiperChange(file: any) {
  if (file.raw) {
    const reader = new FileReader()
    reader.onload = (e) => {
      swiperList.value.push({ name: file.name, url: e.target?.result as string })
    }
    reader.readAsDataURL(file.raw)
  }
}

function handleSwiperRemove() {}

function loadFormFromStorage(id: number) {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (!saved) return
  try {
    const list = JSON.parse(saved)
    const goods = list.find((g: any) => g.id === id)
    if (goods) {
      Object.assign(form, {
        type: goods.type || '实物',
        relatedId: goods.relatedId ?? 0,
        relatedName: goods.relatedName || '',
        name: goods.name || '',
        image: goods.image || '',
        description: goods.description || '',
        detail: goods.detail || '',
        sort: goods.sort ?? 0,
        enabled: goods.enabled !== undefined ? goods.enabled : true,
        exchangeMode: goods.exchangeMode || '纯积分',
        points: goods.points ?? 500,
        cashAmount: goods.cashAmount ?? 0,
        stock: goods.stock ?? 100,
        dailyLimit: goods.dailyLimit ?? 0,
        totalLimit: goods.totalLimit ?? 0,
        deliveryType: goods.deliveryType || '邮寄',
        pickupStores: goods.pickupStores || [],
        pickupDays: goods.pickupDays ?? 7,
        couponCount: goods.couponCount ?? 1,
        couponValidType: goods.couponValidType || '领取后N天有效',
        couponValidDays: goods.couponValidDays ?? 30,
        couponValidRange: goods.couponValidRange || [],
      })
      if (goods.specs && Array.isArray(goods.specs)) {
        specs.value = goods.specs
      }
      if (goods.swiperList && Array.isArray(goods.swiperList)) {
        swiperList.value = goods.swiperList
      }
    }
  } catch (e) {
    console.error('Failed to load goods data:', e)
  }
}

function handleSave() {
  formRef.value?.validate((valid) => {
    if (!valid) {
      ElMessage.warning('请完善必填项')
      return
    }
    saving.value = true

    const isEditMode = !!route.query.id
    const editId = isEditMode ? Number(route.query.id) : 0
    const saved = localStorage.getItem(STORAGE_KEY)
    let list: any[] = saved ? JSON.parse(saved) : []

    let maxId = 0
    list.forEach(g => { if (g.id > maxId) maxId = g.id })
    const newId = isEditMode ? editId : maxId + 1

    const existingItem = isEditMode ? list.find(g => g.id === editId) : null

    const newGoods = {
      id: newId,
      name: form.name,
      type: form.type,
      exchangeMode: form.exchangeMode,
      points: form.points,
      cashAmount: form.cashAmount,
      deliveryType: form.deliveryType,
      stock: form.stock,
      sales: existingItem?.sales ?? 0,
      status: form.enabled ? '已上架' : '已下架',
      image: form.image,
      relatedId: form.relatedId,
      relatedName: form.relatedName,
      description: form.description,
      detail: form.detail,
      sort: form.sort,
      enabled: form.enabled,
      dailyLimit: form.dailyLimit,
      totalLimit: form.totalLimit,
      pickupStores: form.pickupStores,
      pickupDays: form.pickupDays,
      couponCount: form.couponCount,
      couponValidType: form.couponValidType,
      couponValidDays: form.couponValidDays,
      couponValidRange: form.couponValidRange,
      specs: specs.value,
      swiperList: swiperList.value,
    }

    if (isEditMode) {
      const idx = list.findIndex(g => g.id === editId)
      if (idx !== -1) {
        list[idx] = { ...list[idx], ...newGoods, id: newId }
      } else {
        list.push(newGoods)
      }
    } else {
      list.push(newGoods)
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(list))

    setTimeout(() => {
      saving.value = false
      ElMessage.success(isEditMode ? '修改成功' : '新增成功')
      handleBack()
    }, 500)
  })
}

function handleBack() {
  router.push('/point-mall/goods')
}

onMounted(() => {
  if (route.query.id) {
    loadFormFromStorage(Number(route.query.id))
  }
})
</script>

<style scoped lang="scss">
.create-form {
  background: #fff;
  padding: 20px;
  margin-top: 12px;
  border-radius: 4px;
}
.form-section {
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid #ebeef5;
  &:last-of-type { border-bottom: none; }
}
.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 16px;
  padding-left: 10px;
  border-left: 3px solid #409eff;
}
.form-tip {
  color: #606266;
  font-size: 13px;
  margin-left: 8px;
}
.unit {
  color: #909399;
  font-size: 13px;
  margin-left: 8px;
}
.image-uploader {
  :deep(.el-upload) {
    border: 1px dashed #d9d9d9;
    border-radius: 6px;
    cursor: pointer;
    width: 120px;
    height: 120px;
    display: flex;
    align-items: center;
    justify-content: center;
    &:hover { border-color: #409eff; }
  }
  .image-preview {
    width: 120px;
    height: 120px;
    object-fit: cover;
    border-radius: 6px;
  }
  .uploader-icon {
    font-size: 28px;
    color: #8c939d;
  }
}
.upload-tip {
  color: #909399;
  font-size: 12px;
  margin-top: 4px;
}
.image-uploader-list {
  :deep(.el-upload-list) { display: flex; flex-wrap: wrap; gap: 8px; }
}
.rich-editor-placeholder {
  .editor-tip { color: #909399; font-size: 12px; margin-top: 4px; }
}
.form-footer {
  padding-top: 20px;
  border-top: 1px solid #ebeef5;
  display: flex;
  gap: 10px;
  justify-content: center;
}
.select-filter {
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 12px;
  .filter-tag { margin-left: 4px; }
}
.points-value {
  color: #e6a23c;
  font-weight: 600;
}
.spec-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  .spec-tip { color: #909399; font-size: 13px; }
}
</style>
