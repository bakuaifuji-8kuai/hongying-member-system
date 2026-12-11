<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="分类名称">
          <el-input v-model="filterForm.name" placeholder="请输入分类名称" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="分类编码">
          <el-input v-model="filterForm.code" placeholder="请输入分类编码" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item label="业务类型">
          <el-select v-model="filterForm.businessType" placeholder="请选择业务类型" clearable style="width: 160px">
            <el-option label="商品" value="商品" />
            <el-option label="停车" value="停车" />
            <el-option label="运费" value="运费" />
            <el-option label="充值" value="充值" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">
            <el-icon><component :is="'Search'" /></el-icon>筛选
          </el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="table-container">
      <div class="action-bar">
        <div>
          <el-button type="primary" @click="handleAdd">
            <el-icon><component :is="'Plus'" /></el-icon>新建税收分类
          </el-button>
          <el-button type="success" plain @click="handleImport">
            <el-icon><component :is="'Upload'" /></el-icon>批量导入税收分类
          </el-button>
        </div>
      </div>
      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="code" label="税收分类编码" width="140" />
        <el-table-column prop="name" label="税收分类名称" min-width="160" />
        <el-table-column prop="businessType" label="业务类型" width="100" align="center">
          <template #default="{ row }">
            <el-tag size="small" :type="businessTagType(row.businessType)">{{ row.businessType }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="parent" label="上级分类" min-width="140" />
        <el-table-column prop="taxRate" label="税率" width="90" align="center" />
        <el-table-column prop="sort" label="排序" width="80" align="center" />
        <el-table-column prop="status" label="状态" width="90" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === '启用' ? 'success' : 'danger'" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="340" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleEdit(row as CategoryItem)">编辑</el-button>
            <el-button v-if="row.businessType === '商品'" type="success" link size="small" @click="handleRelateGoods(row as CategoryItem)">关联商品</el-button>
            <el-button type="warning" link size="small" @click="handleSetRate(row as CategoryItem)">设置税率</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row as CategoryItem)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 新建/编辑税收分类 -->
    <el-dialog v-model="formVisible" :title="isEdit ? '编辑税收分类' : '新建税收分类'" width="500px">
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="110px">
        <el-form-item label="业务类型" prop="businessType">
          <el-select v-model="formData.businessType" :disabled="isEdit" placeholder="请选择业务类型" style="width: 100%">
            <el-option label="商品" value="商品" />
            <el-option label="停车" value="停车" />
            <el-option label="运费" value="运费" />
            <el-option label="充值" value="充值" />
          </el-select>
          <span class="form-tip">新建税收分类只针对于业务类型为商品类</span>
        </el-form-item>
        <el-form-item label="税收分类编码" prop="code">
          <el-input v-model="formData.code" placeholder="请输入税收分类编码" />
        </el-form-item>
        <el-form-item label="税收分类名称" prop="name">
          <el-input v-model="formData.name" placeholder="请输入税收分类名称" />
        </el-form-item>
        <el-form-item label="上级分类">
          <el-select v-model="formData.parent" placeholder="请选择上级分类" style="width: 100%">
            <el-option label="无" value="" />
            <el-option v-for="p in parentOptions" :key="p.value" :label="p.label" :value="p.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="税率" prop="taxRate">
          <el-select v-model="formData.taxRate" placeholder="请选择税率" style="width: 100%">
            <el-option label="13%" value="13%" />
            <el-option label="9%" value="9%" />
            <el-option label="6%" value="6%" />
            <el-option label="3%" value="3%" />
            <el-option label="0%" value="0%" />
          </el-select>
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input-number v-model="formData.sort" :min="0" :max="999" placeholder="排序" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="formData.status" placeholder="请选择状态" style="width: 100%">
            <el-option label="启用" value="启用" />
            <el-option label="停用" value="停用" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="formVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">保存</el-button>
      </template>
    </el-dialog>

    <!-- 批量导入税收分类 -->
    <el-dialog v-model="importVisible" title="批量导入税收分类" width="520px">
      <el-alert type="info" :closable="false" show-icon style="margin-bottom: 12px">
        <template #title>
          <div>1、批量导入税收分类针对于商品类的税收分类</div>
          <div>2、请谨慎维护发票的税收分类信息，信息错误会导致开票错误</div>
        </template>
      </el-alert>
      <div class="import-template">
        <span class="import-label">导入模板字段：</span>
        <el-tag size="small" style="margin-right: 8px">税收分类编码（必填）</el-tag>
        <el-tag size="small" type="info">税收分类名称（必填）</el-tag>
      </div>
      <el-upload drag :auto-upload="false" :limit="1" accept=".xlsx,.xls,.csv">
        <el-icon class="el-icon--upload"><component :is="'UploadFilled'" /></el-icon>
        <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
        <template #tip>
          <div class="el-upload__tip">仅支持 .xlsx / .xls / .csv 格式文件</div>
        </template>
      </el-upload>
      <template #footer>
        <el-button @click="importVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmImport">上传并保存</el-button>
      </template>
    </el-dialog>

    <!-- 关联商品 -->
    <el-dialog v-model="goodsVisible" :title="`关联商品 - ${currentRow?.name ?? ''}`" width="680px">
      <div class="relate-action">
        <el-button type="primary" plain size="small" @click="handleRelateCategory">
          <el-icon><component :is="'Connection'" /></el-icon>关联经营分类
        </el-button>
        <el-button type="success" plain size="small" @click="handleRelateGoodsItem">
          <el-icon><component :is="'Goods'" /></el-icon>关联商品
        </el-button>
        <span class="form-tip-inline">可通过关联经营分类和商品两种方式来关联税收分类</span>
      </div>
      <el-tabs v-model="goodsTab">
        <el-tab-pane label="关联经营分类" name="category">
          <el-table :data="relatedCategories" border stripe style="width: 100%">
            <el-table-column type="index" label="序号" width="60" align="center" />
            <el-table-column prop="name" label="经营分类" min-width="180" />
            <el-table-column label="操作" width="120" align="center">
              <template #default="{ row }">
                <el-button type="danger" link size="small" @click="removeRelatedCategory(row as RefItem)">移除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="关联商品" name="goods">
          <el-table :data="relatedGoods" border stripe style="width: 100%">
            <el-table-column type="index" label="序号" width="60" align="center" />
            <el-table-column prop="code" label="商品编码" width="140" />
            <el-table-column prop="name" label="商品名称" min-width="180" />
            <el-table-column label="操作" width="120" align="center">
              <template #default="{ row }">
                <el-button type="danger" link size="small" @click="removeRelatedGoods(row as RefItem)">移除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
      <el-alert type="warning" :closable="false" show-icon style="margin-top: 12px">
        <template #title>
          优先级：商品 &gt; 商品所属经营分类。商品若直接关联税收分类则取此分类；否则取所属经营分类的税收分类。
        </template>
      </el-alert>
      <template #footer>
        <el-button @click="goodsVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <!-- 设置税率 -->
    <el-dialog v-model="rateVisible" :title="`设置税率 - ${currentRow?.name ?? ''}`" width="640px">
      <div class="relate-action">
        <el-button type="primary" plain size="small" @click="handleAddTaxNo">
          <el-icon><component :is="'Plus'" /></el-icon>添加税号
        </el-button>
        <span class="form-tip-inline">一个税收分类可对应多个税号，每个税号可设置一个税率</span>
      </div>
      <el-table :data="rateList" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="taxNoName" label="企业税号" min-width="220" />
        <el-table-column label="税率" width="160" align="center">
          <template #default="{ row }">
            <el-select v-model="row.rate" placeholder="选择税率" size="small" style="width: 110px">
              <el-option label="13%" value="13%" />
              <el-option label="9%" value="9%" />
              <el-option label="6%" value="6%" />
              <el-option label="3%" value="3%" />
              <el-option label="0%" value="0%" />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="100" align="center">
          <template #default="{ $index }">
            <el-button type="danger" link size="small" @click="rateList.splice($index, 1)">移除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <template #footer>
        <el-button @click="rateVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmRate">保存</el-button>
      </template>
    </el-dialog>

    <!-- 选择关联经营分类 -->
    <el-dialog v-model="categorySelectVisible" title="关联经营分类" width="480px" append-to-body>
      <el-select v-model="pendingCategories" multiple placeholder="请选择经营分类" style="width: 100%">
        <el-option v-for="c in categoryOptions" :key="c" :label="c" :value="c" />
      </el-select>
      <span class="form-tip">一个经营分类只能关联一个税收分类，已关联其他税收分类的经营分类无法被勾选</span>
      <template #footer>
        <el-button @click="categorySelectVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmAddCategories">确定</el-button>
      </template>
    </el-dialog>

    <!-- 选择关联商品 -->
    <el-dialog v-model="goodsSelectVisible" title="关联商品" width="480px" append-to-body>
      <el-select v-model="pendingGoods" multiple placeholder="请选择商品" style="width: 100%">
        <el-option v-for="g in goodsOptions" :key="g.code" :label="g.name" :value="g.code" />
      </el-select>
      <span class="form-tip">可选商品来源于商城商品库，一个商品只能关联一个税收分类</span>
      <template #footer>
        <el-button @click="goodsSelectVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmAddGoods">确定</el-button>
      </template>
    </el-dialog>

    <!-- 选择税号 -->
    <el-dialog v-model="taxNoSelectVisible" title="添加税号" width="480px" append-to-body>
      <el-select v-model="pendingTaxNo" placeholder="请选择企业税号" style="width: 100%">
        <el-option v-for="t in taxNoOptions" :key="t.value" :label="t.label" :value="t.value" />
      </el-select>
      <template #footer>
        <el-button @click="taxNoSelectVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmAddTaxNo">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox, FormInstance, FormRules } from 'element-plus'

interface CategoryItem {
  id: number
  code: string
  name: string
  businessType: string
  parent: string
  taxRate: string
  sort: number
  status: string
}

interface RefItem {
  code?: string
  name: string
}

interface RateItem {
  taxNoName: string
  rate: string
}

const filterForm = reactive({ name: '', code: '', businessType: '' })

const parentOptions = [
  { label: '纺织品', value: '纺织品' },
  { label: '日用化学品', value: '日用化学品' },
  { label: '食品', value: '食品' },
  { label: '电子产品', value: '电子产品' },
]

const tableData = ref<CategoryItem[]>([
  { id: 1, code: '101010102', name: '服装', businessType: '商品', parent: '纺织品', taxRate: '13%', sort: 1, status: '启用' },
  { id: 2, code: '101010103', name: '鞋帽', businessType: '商品', parent: '纺织品', taxRate: '13%', sort: 2, status: '启用' },
  { id: 3, code: '101020201', name: '化妆品', businessType: '商品', parent: '日用化学品', taxRate: '13%', sort: 3, status: '启用' },
  { id: 4, code: '101020202', name: '洗护用品', businessType: '商品', parent: '日用化学品', taxRate: '13%', sort: 4, status: '启用' },
  { id: 5, code: '102010301', name: '休闲食品', businessType: '商品', parent: '食品', taxRate: '9%', sort: 5, status: '启用' },
  { id: 6, code: '102010302', name: '饮料', businessType: '商品', parent: '食品', taxRate: '9%', sort: 6, status: '停用' },
  { id: 7, code: '103010401', name: '家用电器', businessType: '商品', parent: '电子产品', taxRate: '13%', sort: 7, status: '启用' },
  { id: 8, code: '103010402', name: '数码配件', businessType: '商品', parent: '电子产品', taxRate: '13%', sort: 8, status: '启用' },
  { id: 9, code: '200100001', name: '停车服务费', businessType: '停车', parent: '', taxRate: '6%', sort: 9, status: '启用' },
  { id: 10, code: '300100001', name: '运费', businessType: '运费', parent: '', taxRate: '6%', sort: 10, status: '启用' },
  { id: 11, code: '400100001', name: '购卡充值', businessType: '充值', parent: '', taxRate: '6%', sort: 11, status: '启用' },
])

const filteredData = computed(() => {
  let list = tableData.value
  if (filterForm.name) list = list.filter(i => i.name.includes(filterForm.name))
  if (filterForm.code) list = list.filter(i => i.code.includes(filterForm.code))
  if (filterForm.businessType) list = list.filter(i => i.businessType === filterForm.businessType)
  return list
})

function businessTagType(type: string) {
  const map: Record<string, string> = { 商品: '', 停车: 'warning', 运费: 'success', 充值: 'info' }
  return map[type] || 'info'
}

const formVisible = ref(false)
const isEdit = ref(false)
const formRef = ref<FormInstance>()
const currentRow = ref<CategoryItem>()

const formData = reactive({
  code: '',
  name: '',
  businessType: '商品',
  parent: '',
  taxRate: '',
  sort: 0,
  status: '启用',
})

const formRules: FormRules = {
  code: [{ required: true, message: '请输入税收分类编码', trigger: 'blur' }],
  name: [{ required: true, message: '请输入税收分类名称', trigger: 'blur' }],
  businessType: [{ required: true, message: '请选择业务类型', trigger: 'change' }],
  taxRate: [{ required: true, message: '请选择税率', trigger: 'change' }],
}

function handleSearch() { ElMessage.success('筛选成功') }
function handleReset() { filterForm.name = ''; filterForm.code = ''; filterForm.businessType = '' }

function handleAdd() {
  isEdit.value = false
  formData.code = ''
  formData.name = ''
  formData.businessType = '商品'
  formData.parent = ''
  formData.taxRate = ''
  formData.sort = 0
  formData.status = '启用'
  formVisible.value = true
}

function handleEdit(row: CategoryItem) {
  isEdit.value = true
  currentRow.value = row
  formData.code = row.code
  formData.name = row.name
  formData.businessType = row.businessType
  formData.parent = row.parent
  formData.taxRate = row.taxRate
  formData.sort = row.sort
  formData.status = row.status
  formVisible.value = true
}

function handleSubmit() {
  formRef.value?.validate((valid) => {
    if (valid) {
      if (isEdit.value && currentRow.value) {
        currentRow.value.code = formData.code
        currentRow.value.name = formData.name
        currentRow.value.businessType = formData.businessType
        currentRow.value.parent = formData.parent
        currentRow.value.taxRate = formData.taxRate
        currentRow.value.sort = formData.sort
        currentRow.value.status = formData.status
        ElMessage.success('编辑成功')
      } else {
        tableData.value.unshift({
          id: Date.now(),
          code: formData.code,
          name: formData.name,
          businessType: formData.businessType,
          parent: formData.parent,
          taxRate: formData.taxRate,
          sort: formData.sort,
          status: formData.status,
        })
        ElMessage.success('新建成功')
      }
      formVisible.value = false
    }
  })
}

function handleDelete(row: CategoryItem) {
  ElMessageBox.confirm(`确认删除税收分类【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      const index = tableData.value.findIndex(i => i.id === row.id)
      if (index > -1) {
        tableData.value.splice(index, 1)
        ElMessage.success('删除成功')
      }
    })
    .catch(() => {})
}

// 批量导入
const importVisible = ref(false)
function handleImport() {
  importVisible.value = true
}
function confirmImport() {
  ElMessage.success('导入成功，已新增税收分类')
  importVisible.value = false
}

// 关联商品
const goodsVisible = ref(false)
const goodsTab = ref('category')
const relatedCategories = ref<RefItem[]>([])
const relatedGoods = ref<RefItem[]>([])
const categorySelectVisible = ref(false)
const goodsSelectVisible = ref(false)
const pendingCategories = ref<string[]>([])
const pendingGoods = ref<string[]>([])

const categoryOptions = ['女装-上衣', '女装-裙装', '男装-外套', '鞋品-女鞋', '食品-零食']
const goodsOptions = [
  { code: 'G001', name: '百丽乐福鞋' },
  { code: 'G002', name: '纯棉T恤' },
  { code: 'G003', name: '羊毛大衣' },
  { code: 'G004', name: '休闲零食大礼包' },
  { code: 'G005', name: '不锈钢保温杯' },
]

const goodsMap = ref<Record<number, { categories: RefItem[]; goods: RefItem[] }>>({})

function handleRelateGoods(row: CategoryItem) {
  currentRow.value = row
  const data = goodsMap.value[row.id] || { categories: [], goods: [] }
  goodsMap.value[row.id] = data
  relatedCategories.value = data.categories
  relatedGoods.value = data.goods
  goodsTab.value = 'category'
  goodsVisible.value = true
}

function handleRelateCategory() {
  pendingCategories.value = []
  categorySelectVisible.value = true
}

function confirmAddCategories() {
  if (pendingCategories.value.length === 0) {
    ElMessage.warning('请选择经营分类')
    return
  }
  const existing = new Set(relatedCategories.value.map(c => c.name))
  let added = 0
  pendingCategories.value.forEach(name => {
    if (!existing.has(name)) {
      relatedCategories.value.push({ name })
      added++
    }
  })
  ElMessage.success(added > 0 ? `已关联${added}个经营分类` : '所选分类已关联')
  categorySelectVisible.value = false
}

function removeRelatedCategory(item: RefItem) {
  const index = relatedCategories.value.findIndex(c => c.name === item.name)
  if (index > -1) relatedCategories.value.splice(index, 1)
  ElMessage.success('已移除')
}

function handleRelateGoodsItem() {
  pendingGoods.value = []
  goodsSelectVisible.value = true
}

function confirmAddGoods() {
  if (pendingGoods.value.length === 0) {
    ElMessage.warning('请选择商品')
    return
  }
  const existing = new Set(relatedGoods.value.map(g => g.code))
  let added = 0
  pendingGoods.value.forEach(code => {
    if (!existing.has(code)) {
      const g = goodsOptions.find(o => o.code === code)
      if (g) {
        relatedGoods.value.push({ code: g.code, name: g.name })
        added++
      }
    }
  })
  ElMessage.success(added > 0 ? `已关联${added}个商品` : '所选商品已关联')
  goodsSelectVisible.value = false
}

function removeRelatedGoods(item: RefItem) {
  const index = relatedGoods.value.findIndex(g => g.code === item.code)
  if (index > -1) relatedGoods.value.splice(index, 1)
  ElMessage.success('已移除')
}

// 设置税率
const rateVisible = ref(false)
const rateList = ref<RateItem[]>([])
const taxNoSelectVisible = ref(false)
const pendingTaxNo = ref('')

const taxNoOptions = [
  { label: '泓盈商管商业管理有限公司（914403001923560123）', value: '泓盈商管商业管理有限公司' },
  { label: '泓盈商管华南分公司（91440300MA5G8ABC01）', value: '泓盈商管华南分公司' },
  { label: '泓盈商管华东分公司（91310000MA1FLDEF02）', value: '泓盈商管华东分公司' },
  { label: '泓盈商管华北分公司（91110105MA00GHIJ03）', value: '泓盈商管华北分公司' },
]

const rateMap = ref<Record<number, RateItem[]>>({})

function handleSetRate(row: CategoryItem) {
  currentRow.value = row
  rateList.value = rateMap.value[row.id] ? [...rateMap.value[row.id]] : []
  rateVisible.value = true
}

function handleAddTaxNo() {
  pendingTaxNo.value = ''
  taxNoSelectVisible.value = true
}

function confirmAddTaxNo() {
  if (!pendingTaxNo.value) {
    ElMessage.warning('请选择企业税号')
    return
  }
  if (rateList.value.some(r => r.taxNoName === pendingTaxNo.value)) {
    ElMessage.warning('该税号已添加')
    return
  }
  rateList.value.push({ taxNoName: pendingTaxNo.value, rate: '' })
  ElMessage.success('已添加税号')
  taxNoSelectVisible.value = false
}

function confirmRate() {
  if (currentRow.value) {
    rateMap.value[currentRow.value.id] = [...rateList.value]
  }
  ElMessage.success('税率设置已保存')
  rateVisible.value = false
}
</script>

<style scoped lang="scss">
.form-tip {
  display: block;
  color: #909399;
  font-size: 12px;
  line-height: 1.6;
}
.form-tip-inline {
  color: #909399;
  font-size: 12px;
  margin-left: 12px;
}
.relate-action {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
  gap: 8px;
}
.import-template {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}
.import-label {
  color: #606266;
  font-size: 13px;
  margin-right: 8px;
}
</style>
