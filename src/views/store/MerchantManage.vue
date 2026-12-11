<template>
  <div class="page-container">
    <BaseListPage
      ref="listRef"
      :filters="filters"
      :columns="columns"
      :data="tableData"
      show-index
      show-action
      :action-width="160"
    >
      <template #action-bar>
        <el-button type="success" @click="handleExport">
          <el-icon><component :is="'Download'" /></el-icon>导出
        </el-button>
      </template>
      <template #status="{ row }">
        <el-tag :type="row.status === '启用' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
      </template>
      <template #action="{ row }">
        <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
        <el-button type="warning" link size="small" @click="handleEdit(row)">编辑</el-button>
      </template>
    </BaseListPage>

    <el-dialog v-model="dialogVisible" :title="`商户详情 - ${currentRow?.merchantName}`" width="720px">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="商户编号">{{ currentRow?.merchantCode }}</el-descriptions-item>
        <el-descriptions-item label="商户名称">{{ currentRow?.merchantName }}</el-descriptions-item>
        <el-descriptions-item label="商户类型">
          <el-tag size="small">{{ currentRow?.merchantType }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="currentRow?.status === '启用' ? 'success' : 'info'" size="small">{{ currentRow?.status }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="联系人">{{ currentRow?.contact }}</el-descriptions-item>
        <el-descriptions-item label="联系电话">{{ currentRow?.phone }}</el-descriptions-item>
        <el-descriptions-item label="法定代表人">{{ currentRow?.legalPerson }}</el-descriptions-item>
        <el-descriptions-item label="注册资金">{{ currentRow?.capital }}</el-descriptions-item>
        <el-descriptions-item label="统一社会信用代码" :span="2">{{ currentRow?.creditCode }}</el-descriptions-item>
        <el-descriptions-item label="注册地址" :span="2">{{ currentRow?.address }}</el-descriptions-item>
        <el-descriptions-item label="合作开始日期">{{ currentRow?.startDate }}</el-descriptions-item>
        <el-descriptions-item label="合作结束日期">{{ currentRow?.endDate }}</el-descriptions-item>
        <el-descriptions-item label="关联门店数" :span="2">
          <el-tag type="warning" size="large">{{ currentRow?.storeCount || 0 }} 家门店</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="创建时间" :span="2">{{ currentRow?.createTime }}</el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">{{ currentRow?.remark || '-' }}</el-descriptions-item>
      </el-descriptions>

      <el-divider content-position="left">关联门店</el-divider>
      <el-table :data="currentRow?.stores || []" border size="small" style="margin-bottom: 16px">
        <el-table-column prop="storeCode" label="门店编号" width="120" />
        <el-table-column prop="storeName" label="门店名称" min-width="150" />
        <el-table-column prop="areaName" label="所属区域" width="120" />
        <el-table-column prop="storeType" label="门店类型" width="100" />
        <el-table-column prop="status" label="状态" width="80">
          <template #default="{ row }">
            <el-tag :type="row.status === '启用' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
      </el-table>

      <template #footer>
        <el-button @click="dialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="editVisible" :title="`编辑商户 - ${currentRow?.merchantName}`" width="560px">
      <el-form ref="formRef" :model="form" :rules="formRules" label-width="120px">
        <el-form-item label="商户编号">
          <el-input v-model="form.merchantCode" disabled />
        </el-form-item>
        <el-form-item label="商户名称" prop="merchantName">
          <el-input v-model="form.merchantName" placeholder="请输入商户名称" />
        </el-form-item>
        <el-form-item label="商户类型" prop="merchantType">
          <el-select v-model="form.merchantType" placeholder="请选择商户类型" style="width: 100%">
            <el-option label="品牌方" value="品牌方" />
            <el-option label="代理商" value="代理商" />
            <el-option label="加盟商" value="加盟商" />
            <el-option label="联营方" value="联营方" />
            <el-option label="供应商" value="供应商" />
          </el-select>
        </el-form-item>
        <el-form-item label="联系人" prop="contact">
          <el-input v-model="form.contact" placeholder="请输入联系人" />
        </el-form-item>
        <el-form-item label="联系电话" prop="phone">
          <el-input v-model="form.phone" placeholder="请输入联系电话" />
        </el-form-item>
        <el-form-item label="法定代表人">
          <el-input v-model="form.legalPerson" placeholder="请输入法定代表人" />
        </el-form-item>
        <el-form-item label="注册资金">
          <el-input v-model="form.capital" placeholder="请输入注册资金" />
        </el-form-item>
        <el-form-item label="统一社会信用代码">
          <el-input v-model="form.creditCode" placeholder="请输入统一社会信用代码" />
        </el-form-item>
        <el-form-item label="注册地址">
          <el-input v-model="form.address" type="textarea" :rows="2" placeholder="请输入注册地址" />
        </el-form-item>
        <el-form-item label="合作开始日期">
          <el-date-picker v-model="form.startDate" type="date" value-format="YYYY-MM-DD" placeholder="请选择合作开始日期" style="width: 100%" />
        </el-form-item>
        <el-form-item label="合作结束日期">
          <el-date-picker v-model="form.endDate" type="date" value-format="YYYY-MM-DD" placeholder="请选择合作结束日期" style="width: 100%" />
        </el-form-item>
        <el-form-item label="状态">
          <el-radio-group v-model="form.status">
            <el-radio label="启用">启用</el-radio>
            <el-radio label="禁用">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="form.remark" type="textarea" :rows="3" placeholder="请输入备注信息" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="editVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox, FormInstance, FormRules } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'
import type { FilterOption, TableColumn } from '@/components/BaseListPage.vue'

const listRef = ref()

const filters: FilterOption[] = [
  { prop: 'merchantName', label: '商户名称', type: 'input' },
  { prop: 'merchantCode', label: '商户编号', type: 'input' },
  { prop: 'merchantType', label: '商户类型', type: 'select', options: [
    { label: '品牌方', value: '品牌方' },
    { label: '代理商', value: '代理商' },
    { label: '加盟商', value: '加盟商' },
    { label: '联营方', value: '联营方' },
    { label: '供应商', value: '供应商' },
  ]},
  { prop: 'status', label: '状态', type: 'select', options: [
    { label: '启用', value: '启用' },
    { label: '禁用', value: '禁用' },
  ]},
]

const columns: TableColumn[] = [
  { prop: 'merchantCode', label: '商户编号', width: 120, align: 'center' },
  { prop: 'merchantName', label: '商户名称', minWidth: 150 },
  { prop: 'merchantType', label: '商户类型', width: 100, align: 'center' },
  { prop: 'storeCount', label: '门店数量', width: 90, align: 'center' },
  { prop: 'contact', label: '联系人', width: 100 },
  { prop: 'phone', label: '联系电话', width: 130 },
  { prop: 'status', label: '状态', width: 100, align: 'center', slot: 'status' },
  { prop: 'createTime', label: '创建时间', width: 170 },
]

interface StoreInfo {
  storeCode: string
  storeName: string
  areaName: string
  storeType: string
  status: string
}

interface MerchantItem {
  merchantCode: string
  merchantName: string
  merchantType: string
  storeCount: number
  stores: StoreInfo[]
  contact: string
  phone: string
  creditCode: string
  legalPerson: string
  capital: string
  address: string
  startDate: string
  endDate: string
  status: string
  createTime: string
  remark: string
}

const tableData = ref<MerchantItem[]>([
  {
    merchantCode: 'M0001',
    merchantName: '星巴克咖啡',
    merchantType: '品牌方',
    storeCount: 3,
    stores: [
      { storeCode: 'S10001', storeName: '洋湖水街-肯德基', areaName: '深圳南区', storeType: '旗舰店', status: '启用' },
      { storeCode: 'S10002', storeName: '洋湖水街-海底捞火锅', areaName: '深圳南区', storeType: '旗舰店', status: '启用' },
      { storeCode: 'S10007', storeName: '天心阁古玩城-CoCo都可茶饮', areaName: '深圳南区', storeType: '旗舰店', status: '启用' },
    ],
    contact: '王伟',
    phone: '13900000001',
    creditCode: '91310000789012345X',
    legalPerson: '张景庚',
    capital: '500万元',
    address: '上海市浦东新区世纪大道100号',
    startDate: '2024-01-01',
    endDate: '2029-12-31',
    status: '启用',
    createTime: '2026-07-20 09:00:00',
    remark: '全球知名咖啡连锁品牌，在华旗舰店',
  },
  {
    merchantCode: 'M0002',
    merchantName: '肯德基',
    merchantType: '加盟商',
    storeCount: 2,
    stores: [
      { storeCode: 'S10001', storeName: '洋湖水街-肯德基', areaName: '深圳南区', storeType: '旗舰店', status: '启用' },
      { storeCode: 'S10003', storeName: '洋湖水街-瑞幸咖啡', areaName: '广州东区', storeType: '标准店', status: '启用' },
    ],
    contact: '李明',
    phone: '13900000002',
    creditCode: '91310000678901234X',
    legalPerson: '俞敏洪',
    capital: '1000万元',
    address: '上海市徐汇区天钥桥路333号',
    startDate: '2023-06-01',
    endDate: '2028-05-31',
    status: '启用',
    createTime: '2026-07-19 10:30:00',
    remark: '',
  },
  {
    merchantCode: 'M0003',
    merchantName: '优衣库',
    merchantType: '品牌方',
    storeCount: 4,
    stores: [
      { storeCode: 'S10001', storeName: '洋湖水街-肯德基', areaName: '深圳南区', storeType: '旗舰店', status: '启用' },
      { storeCode: 'S10002', storeName: '洋湖水街-海底捞火锅', areaName: '深圳南区', storeType: '旗舰店', status: '启用' },
      { storeCode: 'S10003', storeName: '洋湖水街-瑞幸咖啡', areaName: '广州东区', storeType: '标准店', status: '启用' },
      { storeCode: 'S10010', storeName: '洋湖水街-喜茶', areaName: '深圳北区', storeType: '标准店', status: '启用' },
    ],
    contact: '陈静',
    phone: '13900000003',
    creditCode: '91310000567890123X',
    legalPerson: '柳井正',
    capital: '800万元',
    address: '上海市静安区南京西路1788号',
    startDate: '2022-01-01',
    endDate: '2027-12-31',
    status: '启用',
    createTime: '2026-07-18 11:15:00',
    remark: '服装连锁品牌',
  },
  {
    merchantCode: 'M0004',
    merchantName: '永辉超市',
    merchantType: '联营方',
    storeCount: 3,
    stores: [
      { storeCode: 'S10003', storeName: '洋湖水街-瑞幸咖啡', areaName: '广州东区', storeType: '标准店', status: '启用' },
      { storeCode: 'S10004', storeName: '洋湖水街-麦当劳', areaName: '广州东区', storeType: '标准店', status: '启用' },
      { storeCode: 'S10005', storeName: '洋湖水街-星巴克咖啡', areaName: '东莞片区', storeType: '社区店', status: '启用' },
    ],
    contact: '张海',
    phone: '13900000004',
    creditCode: '91310000456789012X',
    legalPerson: '张轩松',
    capital: '2000万元',
    address: '福建省福州市鼓楼区湖东路168号',
    startDate: '2023-01-01',
    endDate: '2028-12-31',
    status: '启用',
    createTime: '2026-07-17 14:00:00',
    remark: '',
  },
  {
    merchantCode: 'M0005',
    merchantName: '海底捞火锅',
    merchantType: '加盟商',
    storeCount: 2,
    stores: [
      { storeCode: 'S10001', storeName: '洋湖水街-肯德基', areaName: '深圳南区', storeType: '旗舰店', status: '启用' },
      { storeCode: 'S10007', storeName: '天心阁古玩城-CoCo都可茶饮', areaName: '深圳南区', storeType: '旗舰店', status: '启用' },
    ],
    contact: '刘芳',
    phone: '13900000005',
    creditCode: '91310000345678901X',
    legalPerson: '张勇',
    capital: '300万元',
    address: '四川省成都市简阳市',
    startDate: '2024-03-01',
    endDate: '2029-02-28',
    status: '启用',
    createTime: '2026-07-16 16:45:00',
    remark: '',
  },
  {
    merchantCode: 'M0006',
    merchantName: '屈臣氏',
    merchantType: '代理商',
    storeCount: 4,
    stores: [
      { storeCode: 'S10001', storeName: '洋湖水街-肯德基', areaName: '深圳南区', storeType: '旗舰店', status: '启用' },
      { storeCode: 'S10002', storeName: '洋湖水街-海底捞火锅', areaName: '深圳南区', storeType: '旗舰店', status: '启用' },
      { storeCode: 'S10008', storeName: '天心阁古玩城-盒马鲜生', areaName: '广州西区', storeType: '社区店', status: '启用' },
      { storeCode: 'S10010', storeName: '洋湖水街-喜茶', areaName: '深圳北区', storeType: '标准店', status: '启用' },
    ],
    contact: '黄丽',
    phone: '13900000006',
    creditCode: '91310000234567890X',
    legalPerson: '罗德福',
    capital: '1500万元',
    address: '香港九龙尖沙咀',
    startDate: '2022-06-01',
    endDate: '2027-05-31',
    status: '禁用',
    createTime: '2026-07-15 09:30:00',
    remark: '合同到期，暂停合作',
  },
  {
    merchantCode: 'M0007',
    merchantName: '耐克',
    merchantType: '品牌方',
    storeCount: 2,
    stores: [
      { storeCode: 'S10001', storeName: '洋湖水街-肯德基', areaName: '深圳南区', storeType: '旗舰店', status: '启用' },
      { storeCode: 'S10002', storeName: '洋湖水街-海底捞火锅', areaName: '深圳南区', storeType: '旗舰店', status: '启用' },
    ],
    contact: '赵强',
    phone: '13900000007',
    creditCode: '91310000123456789X',
    legalPerson: '马克·帕克',
    capital: '100万美元',
    address: '美国俄勒冈州比弗顿',
    startDate: '2023-09-01',
    endDate: '2028-08-31',
    status: '启用',
    createTime: '2026-07-14 13:20:00',
    remark: '运动品牌旗舰店',
  },
  {
    merchantCode: 'M0008',
    merchantName: '美宜佳便利店',
    merchantType: '加盟商',
    storeCount: 2,
    stores: [
      { storeCode: 'S10005', storeName: '洋湖水街-星巴克咖啡', areaName: '东莞片区', storeType: '社区店', status: '启用' },
      { storeCode: 'S10009', storeName: '天心阁古玩城-小龙坎老火锅', areaName: '东莞片区', storeType: '便利店', status: '启用' },
    ],
    contact: '孙明',
    phone: '13900000008',
    creditCode: '91310000012345678X',
    legalPerson: '叶志坚',
    capital: '200万元',
    address: '湖南省东莞市南城区',
    startDate: '2024-01-01',
    endDate: '2029-12-31',
    status: '启用',
    createTime: '2026-07-13 15:10:00',
    remark: '',
  },
])

const dialogVisible = ref(false)
const editVisible = ref(false)
const isEdit = ref(false)
const editIndex = ref(-1)
const currentRow = ref<MerchantItem>()
const formRef = ref<FormInstance>()

const defaultForm = () => ({
  merchantCode: '',
  merchantName: '',
  merchantType: '品牌方',
  contact: '',
  phone: '',
  creditCode: '',
  legalPerson: '',
  capital: '',
  address: '',
  startDate: '',
  endDate: '',
  status: '启用',
  remark: '',
})

const form = reactive(defaultForm())

const formRules: FormRules = {
  merchantName: [{ required: true, message: '请输入商户名称', trigger: 'blur' }],
  merchantType: [{ required: true, message: '请选择商户类型', trigger: 'change' }],
  contact: [{ required: true, message: '请输入联系人', trigger: 'blur' }],
  phone: [{ required: true, message: '请输入联系电话', trigger: 'blur' }],
}

function handleView(row: MerchantItem) {
  currentRow.value = row
  dialogVisible.value = true
}

function handleEdit(row: MerchantItem) {
  isEdit.value = true
  editIndex.value = tableData.value.indexOf(row)
  currentRow.value = row
  Object.assign(form, {
    merchantCode: row.merchantCode,
    merchantName: row.merchantName,
    merchantType: row.merchantType,
    contact: row.contact,
    phone: row.phone,
    creditCode: row.creditCode,
    legalPerson: row.legalPerson,
    capital: row.capital,
    address: row.address || '',
    startDate: row.startDate || '',
    endDate: row.endDate || '',
    status: row.status,
    remark: row.remark || '',
  })
  editVisible.value = true
}

function handleSave() {
  formRef.value?.validate((valid) => {
    if (valid) {
      if (isEdit.value && editIndex.value >= 0) {
        const item = tableData.value[editIndex.value]
        Object.assign(item, form)
        ElMessage.success('编辑成功')
      }
      editVisible.value = false
      listRef.value?.loadData()
    }
  })
}

function handleExport() {
  const headers = '商户编号,商户名称,商户类型,门店数量,联系人,联系电话,法定代表人,注册资金,状态,创建时间\n'
  const content = tableData.value.map(row =>
    `${row.merchantCode},${row.merchantName},${row.merchantType},${row.storeCount},${row.contact},${row.phone},${row.legalPerson},${row.capital},${row.status},${row.createTime}`
  ).join('\n')
  const blob = new Blob(['\uFEFF' + headers + content], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = `商户列表_${new Date().toISOString().slice(0, 10)}.csv`
  link.click()
  ElMessage.success('导出成功')
}
</script>
