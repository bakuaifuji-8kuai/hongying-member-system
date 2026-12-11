<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="企业名称">
          <el-input v-model="filterForm.name" placeholder="请输入企业名称" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="企业税号">
          <el-input v-model="filterForm.taxNo" placeholder="请输入企业税号" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="filterForm.status" placeholder="请选择状态" clearable style="width: 140px">
            <el-option label="启用" value="启用" />
            <el-option label="停用" value="停用" />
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
        <el-button type="primary" @click="handleAdd">
          <el-icon><component :is="'Plus'" /></el-icon>新建税号
        </el-button>
      </div>
      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="name" label="企业名称" min-width="180" />
        <el-table-column prop="taxNo" label="企业税号" width="180" />
        <el-table-column prop="address" label="注册地址" min-width="180" />
        <el-table-column prop="phone" label="注册电话" width="130" />
        <el-table-column prop="bank" label="开户银行" min-width="160" />
        <el-table-column prop="account" label="银行账号" width="180" />
        <el-table-column prop="drawer" label="开票人" width="100" align="center" />
        <el-table-column prop="status" label="状态" width="90" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === '启用' ? 'success' : 'danger'" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="260" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as TaxItem)">查看</el-button>
            <el-button type="primary" link size="small" @click="handleEdit(row as TaxItem)">编辑</el-button>
            <el-button type="success" link size="small" @click="handleRelateStore(row as TaxItem)">关联门店</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row as TaxItem)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 新建/编辑/查看税号 -->
    <el-dialog v-model="formVisible" :title="dialogTitle" width="600px">
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="110px" :disabled="formReadOnly">
        <el-form-item label="企业名称" prop="name">
          <el-input v-model="formData.name" placeholder="需与企业营业执照一致" />
        </el-form-item>
        <el-form-item label="企业税号" prop="taxNo">
          <el-input v-model="formData.taxNo" placeholder="纳税人识别号" />
        </el-form-item>
        <el-form-item label="注册地址" prop="address">
          <el-input v-model="formData.address" placeholder="请输入注册地址" />
        </el-form-item>
        <el-form-item label="注册电话" prop="phone">
          <el-input v-model="formData.phone" placeholder="请输入注册电话" />
        </el-form-item>
        <el-form-item label="开户银行" prop="bank">
          <el-input v-model="formData.bank" placeholder="请输入开户银行" />
        </el-form-item>
        <el-form-item label="银行账号" prop="account">
          <el-input v-model="formData.account" placeholder="请输入银行账号" />
        </el-form-item>
        <el-form-item label="发票开票人" prop="drawer">
          <el-input v-model="formData.drawer" placeholder="发票上的开票人" />
        </el-form-item>
        <el-form-item label="发票收款人" prop="payee">
          <el-input v-model="formData.payee" placeholder="发票上的收款人" />
        </el-form-item>
        <el-form-item label="发票复核人" prop="reviewer">
          <el-input v-model="formData.reviewer" placeholder="发票上的复核人" />
        </el-form-item>
        <el-form-item label="开票点编码" prop="billingPointCode">
          <el-input v-model="formData.billingPointCode" placeholder="发票代码，非必填" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="formData.status" placeholder="请选择状态" style="width: 100%">
            <el-option label="启用" value="启用" />
            <el-option label="停用" value="停用" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="formVisible = false">{{ formReadOnly ? '关闭' : '取消' }}</el-button>
        <el-button v-if="!formReadOnly" type="primary" @click="handleSubmit">保存</el-button>
      </template>
    </el-dialog>

    <!-- 关联门店 -->
    <el-dialog v-model="storeVisible" :title="`关联门店 - ${currentRow?.name ?? ''}`" width="620px">
      <div class="store-action">
        <el-button type="primary" link @click="showStoreSelect = !showStoreSelect">
          <el-icon><component :is="'Plus'" /></el-icon>关联门店
        </el-button>
        <span class="store-tip">一个企业税号可关联多个门店，一个门店只可关联一个税号</span>
      </div>
      <div v-if="showStoreSelect" class="store-select-box">
        <el-select v-model="pendingStores" multiple placeholder="请选择门店" style="width: 100%">
          <el-option
            v-for="s in availableStores"
            :key="s"
            :label="s"
            :value="s"
          />
        </el-select>
        <el-button type="primary" size="small" style="margin-left: 8px" @click="confirmAddStores">添加</el-button>
      </div>
      <el-table :data="currentStoreList" border stripe style="width: 100%; margin-top: 12px">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="name" label="门店名称" min-width="180" />
        <el-table-column label="操作" width="120" align="center">
          <template #default="{ row }">
            <el-button type="danger" link size="small" @click="removeStore(row as StoreRef)">移除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <template #footer>
        <el-button @click="storeVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox, FormInstance, FormRules } from 'element-plus'

interface TaxItem {
  id: number
  name: string
  taxNo: string
  address: string
  phone: string
  bank: string
  account: string
  drawer: string
  payee: string
  reviewer: string
  billingPointCode: string
  status: string
}

interface StoreRef {
  name: string
}

const filterForm = reactive({ name: '', taxNo: '', status: '' })

const allStores = [
  '天心阁古玩城-CoCo都可茶饮',
  '洋湖水街-海底捞火锅',
  '洋湖水街-瑞幸咖啡',
  '洋湖水街-星巴克咖啡',
  '天心阁古玩城-永和大王',
  '天心阁古玩城-吉野家',
  '天心阁古玩城-库迪咖啡',
  '天心阁古玩城-罗森',
]

const tableData = ref<TaxItem[]>([
  { id: 1, name: '泓盈商管商业管理有限公司', taxNo: '914403001923560123', address: '长沙市岳麓区中心路3019号', phone: '0755-88888888', bank: '中国工商银行深圳南山支行', account: '4000023019200123456', drawer: '张明', payee: '李娜', reviewer: '王强', billingPointCode: 'DP001', status: '启用' },
  { id: 2, name: '泓盈商管华南分公司', taxNo: '91440300MA5G8ABC01', address: '长沙市岳麓区福华三路星河发展中心', phone: '0755-66666666', bank: '招商银行深圳分行营业部', account: '7559012345678901', drawer: '陈伟', payee: '刘洋', reviewer: '赵敏', billingPointCode: 'DP002', status: '启用' },
  { id: 3, name: '泓盈商管华东分公司', taxNo: '91310000MA1FLDEF02', address: '上海市浦东新区陆家嘴环路1000号', phone: '021-58888888', bank: '交通银行上海浦东分行', account: '310066661234567890', drawer: '孙杰', payee: '周婷', reviewer: '吴磊', billingPointCode: '', status: '启用' },
  { id: 4, name: '泓盈商管华北分公司', taxNo: '91110105MA00GHIJ03', address: '北京市朝阳区建国路88号', phone: '010-65558888', bank: '中国建设银行北京朝阳支行', account: '1100101920001234567', drawer: '林峰', payee: '黄丽', reviewer: '郑凯', billingPointCode: 'DP004', status: '停用' },
  { id: 5, name: '泓盈商管华中分公司', taxNo: '91420100MA4KLMNO04', address: '武汉市江汉区建设大道568号', phone: '027-88886666', bank: '中国农业银行武汉江汉支行', account: '170201040012345', drawer: '胡军', payee: '徐静', reviewer: '朱涛', billingPointCode: '', status: '启用' },
  { id: 6, name: '泓盈商管西南分公司', taxNo: '91510100MA6PQRST05', address: '成都市锦江区人民南路二段1号', phone: '028-86668888', bank: '中信银行成都锦江支行', account: '8111201012345678901', drawer: '何鑫', payee: '郭芳', reviewer: '马超', billingPointCode: 'DP006', status: '启用' },
])

const storeMap = ref<Record<number, StoreRef[]>>({
  1: [{ name: '天心阁古玩城-CoCo都可茶饮' }, { name: '洋湖水街-瑞幸咖啡' }, { name: '天心阁古玩城-永和大王' }],
  2: [{ name: '洋湖水街-海底捞火锅' }, { name: '洋湖水街-星巴克咖啡' }],
  3: [{ name: '天心阁古玩城-吉野家' }, { name: '天心阁古玩城-库迪咖啡' }],
  4: [],
  5: [{ name: '天心阁古玩城-罗森' }],
  6: [],
})

const filteredData = computed(() => {
  let list = tableData.value
  if (filterForm.name) list = list.filter(i => i.name.includes(filterForm.name))
  if (filterForm.taxNo) list = list.filter(i => i.taxNo.includes(filterForm.taxNo))
  if (filterForm.status) list = list.filter(i => i.status === filterForm.status)
  return list
})

const formVisible = ref(false)
const isEdit = ref(false)
const formReadOnly = ref(false)
const formRef = ref<FormInstance>()
const currentRow = ref<TaxItem | null>(null)

const dialogTitle = computed(() => {
  if (formReadOnly.value) return '查看税号'
  return isEdit.value ? '编辑税号' : '新建税号'
})

const formData = reactive({
  name: '',
  taxNo: '',
  address: '',
  phone: '',
  bank: '',
  account: '',
  drawer: '',
  payee: '',
  reviewer: '',
  billingPointCode: '',
  status: '启用',
})

const formRules: FormRules = {
  name: [{ required: true, message: '请输入企业名称', trigger: 'blur' }],
  taxNo: [{ required: true, message: '请输入企业税号', trigger: 'blur' }],
  address: [{ required: true, message: '请输入注册地址', trigger: 'blur' }],
  phone: [{ required: true, message: '请输入注册电话', trigger: 'blur' }],
  bank: [{ required: true, message: '请输入开户银行', trigger: 'blur' }],
  account: [{ required: true, message: '请输入银行账号', trigger: 'blur' }],
  drawer: [{ required: true, message: '请输入发票开票人', trigger: 'blur' }],
  payee: [{ required: true, message: '请输入发票收款人', trigger: 'blur' }],
  reviewer: [{ required: true, message: '请输入发票复核人', trigger: 'blur' }],
}

function handleSearch() { ElMessage.success('筛选成功') }
function handleReset() { filterForm.name = ''; filterForm.taxNo = ''; filterForm.status = '' }

function resetForm() {
  formData.name = ''
  formData.taxNo = ''
  formData.address = ''
  formData.phone = ''
  formData.bank = ''
  formData.account = ''
  formData.drawer = ''
  formData.payee = ''
  formData.reviewer = ''
  formData.billingPointCode = ''
  formData.status = '启用'
}

function handleAdd() {
  isEdit.value = false
  formReadOnly.value = false
  resetForm()
  formVisible.value = true
}

function fillForm(row: TaxItem) {
  formData.name = row.name
  formData.taxNo = row.taxNo
  formData.address = row.address
  formData.phone = row.phone
  formData.bank = row.bank
  formData.account = row.account
  formData.drawer = row.drawer
  formData.payee = row.payee
  formData.reviewer = row.reviewer
  formData.billingPointCode = row.billingPointCode
  formData.status = row.status
}

function handleView(row: TaxItem) {
  isEdit.value = false
  formReadOnly.value = true
  currentRow.value = row
  fillForm(row)
  formVisible.value = true
}

function handleEdit(row: TaxItem) {
  isEdit.value = true
  formReadOnly.value = false
  currentRow.value = row
  fillForm(row)
  formVisible.value = true
}

function handleSubmit() {
  formRef.value?.validate((valid) => {
    if (valid) {
      if (isEdit.value && currentRow.value) {
        const row = currentRow.value
        row.name = formData.name
        row.taxNo = formData.taxNo
        row.address = formData.address
        row.phone = formData.phone
        row.bank = formData.bank
        row.account = formData.account
        row.drawer = formData.drawer
        row.payee = formData.payee
        row.reviewer = formData.reviewer
        row.billingPointCode = formData.billingPointCode
        row.status = formData.status
        ElMessage.success('编辑成功')
      } else {
        const newId = Date.now()
        tableData.value.unshift({
          id: newId,
          name: formData.name,
          taxNo: formData.taxNo,
          address: formData.address,
          phone: formData.phone,
          bank: formData.bank,
          account: formData.account,
          drawer: formData.drawer,
          payee: formData.payee,
          reviewer: formData.reviewer,
          billingPointCode: formData.billingPointCode,
          status: formData.status,
        })
        storeMap.value[newId] = []
        ElMessage.success('新建成功')
      }
      formVisible.value = false
    }
  })
}

function handleDelete(row: TaxItem) {
  ElMessageBox.confirm(`确认删除税号【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      const index = tableData.value.findIndex(i => i.id === row.id)
      if (index > -1) {
        tableData.value.splice(index, 1)
        delete storeMap.value[row.id]
        ElMessage.success('删除成功')
      }
    })
    .catch(() => {})
}

// 关联门店
const storeVisible = ref(false)
const showStoreSelect = ref(false)
const pendingStores = ref<string[]>([])

const currentStoreList = computed(() => {
  if (!currentRow.value) return []
  return storeMap.value[currentRow.value.id] || []
})

const availableStores = computed(() => {
  const used = new Set(currentStoreList.value.map(s => s.name))
  return allStores.filter(s => !used.has(s))
})

function handleRelateStore(row: TaxItem) {
  currentRow.value = row
  showStoreSelect.value = false
  pendingStores.value = []
  storeVisible.value = true
}

function confirmAddStores() {
  if (!currentRow.value) return
  if (pendingStores.value.length === 0) {
    ElMessage.warning('请选择门店')
    return
  }
  const list = storeMap.value[currentRow.value.id] || (storeMap.value[currentRow.value.id] = [])
  pendingStores.value.forEach(name => list.push({ name }))
  ElMessage.success(`已关联${pendingStores.value.length}个门店`)
  pendingStores.value = []
  showStoreSelect.value = false
}

function removeStore(store: StoreRef) {
  if (!currentRow.value) return
  ElMessageBox.confirm(`确认移除门店【${store.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      const list = storeMap.value[currentRow.value!.id] || []
      const index = list.findIndex(s => s.name === store.name)
      if (index > -1) {
        list.splice(index, 1)
        ElMessage.success('已移除')
      }
    })
    .catch(() => {})
}
</script>

<style scoped lang="scss">
.store-action {
  display: flex;
  align-items: center;
  gap: 12px;
}
.store-tip {
  color: #909399;
  font-size: 12px;
}
.store-select-box {
  display: flex;
  align-items: center;
  margin-top: 8px;
}
</style>
