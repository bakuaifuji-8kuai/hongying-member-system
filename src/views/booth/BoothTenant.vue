<template>
  <div class="page-container">
    <div class="page-header">
      <div>
        <h2 class="page-title">摊主管理</h2>
        <p class="page-subtitle">天心阁古玩城摊主档案：资质、经营品类、收款账户与信用状态，拉黑后禁止下单</p>
      </div>
      <el-button type="primary" @click="openForm()">新增摊主</el-button>
    </div>

    <div class="stats-row">
      <div class="stat-card total">
        <div class="stat-num">{{ booth.tenants.length }}</div>
        <div class="stat-label">摊主总数</div>
      </div>
      <div class="stat-card normal">
        <div class="stat-num">{{ countBy('正常') }}</div>
        <div class="stat-label">信用正常</div>
      </div>
      <div class="stat-card warn">
        <div class="stat-num">{{ countBy('警告') }}</div>
        <div class="stat-label">警告</div>
      </div>
      <div class="stat-card black">
        <div class="stat-num">{{ countBy('黑名单') }}</div>
        <div class="stat-label">黑名单</div>
      </div>
    </div>

    <el-card shadow="never" class="main-card">
      <div class="filter-bar">
        <el-form :inline="true" :model="filter">
          <el-form-item label="关键词">
            <el-input v-model="filter.keyword" placeholder="摊主名称 / 联系人 / 手机号" style="width:240px" clearable />
          </el-form-item>
          <el-form-item label="摊主类型">
            <el-select v-model="filter.tenantType" placeholder="全部" style="width:140px" clearable>
              <el-option v-for="t in TENANT_TYPES" :key="t" :label="t" :value="t" />
            </el-select>
          </el-form-item>
          <el-form-item label="信用状态">
            <el-select v-model="filter.creditStatus" placeholder="全部" style="width:140px" clearable>
              <el-option v-for="s in CREDIT_STATUSES" :key="s" :label="s" :value="s" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="page = 1">筛选</el-button>
            <el-button @click="resetFilter">重置</el-button>
          </el-form-item>
        </el-form>
      </div>

      <el-table :data="pagedData" stripe border>
        <el-table-column prop="tenantNo" label="摊主编号" width="130" />
        <el-table-column prop="name" label="摊主名称" min-width="200" show-overflow-tooltip />
        <el-table-column prop="tenantType" label="类型" width="90" align="center" />
        <el-table-column prop="category" label="经营品类" width="110" />
        <el-table-column label="联系人 / 电话" min-width="150">
          <template #default="{ row }">
            <div>{{ row.contact || '-' }}</div>
            <div class="sub-text">{{ row.phone || '-' }}</div>
          </template>
        </el-table-column>
        <el-table-column label="收款账户" min-width="200" show-overflow-tooltip>
          <template #default="{ row }">
            <div>{{ row.bankName || '-' }}</div>
            <div class="sub-text">{{ row.bankAccount || '-' }}</div>
          </template>
        </el-table-column>
        <el-table-column label="信用状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="creditTag(row.creditStatus)" size="small" effect="dark">{{ row.creditStatus }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="建档时间" width="170" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="openDetail(row)">详情</el-button>
            <el-button type="primary" link size="small" @click="openForm(row)">编辑</el-button>
            <el-button
              v-if="row.creditStatus !== '黑名单'"
              type="danger"
              link
              size="small"
              @click="changeCredit(row, '黑名单')"
            >拉黑</el-button>
            <el-button
              v-else
              type="success"
              link
              size="small"
              @click="changeCredit(row, '正常')"
            >恢复</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-container">
        <el-pagination
          v-model:current-page="page"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50]"
          :total="filteredData.length"
          layout="total, sizes, prev, pager, next"
          background
        />
      </div>
    </el-card>

    <!-- 新增 / 编辑 -->
    <el-dialog v-model="formVisible" :title="form.id ? '编辑摊主档案' : '新增摊主档案'" width="720px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="摊主名称" prop="name">
              <el-input v-model="form.name" placeholder="个人姓名或公司名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="摊主类型" prop="tenantType">
              <el-select v-model="form.tenantType" style="width:100%">
                <el-option v-for="t in TENANT_TYPES" :key="t" :label="t" :value="t" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="身份证号">
              <el-input v-model="form.idCard" placeholder="个人摊主填写" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="信用代码">
              <el-input v-model="form.creditCode" placeholder="个体户 / 公司填写" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="经营品类" prop="category">
              <el-select v-model="form.category" style="width:100%">
                <el-option v-for="c in TENANT_CATEGORIES" :key="c" :label="c" :value="c" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="信用状态" prop="creditStatus">
              <el-select v-model="form.creditStatus" style="width:100%">
                <el-option v-for="s in CREDIT_STATUSES" :key="s" :label="s" :value="s" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="联系人" prop="contact">
              <el-input v-model="form.contact" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="手机号" prop="phone">
              <el-input v-model="form.phone" maxlength="11" placeholder="11 位手机号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="开户银行">
              <el-input v-model="form.bankName" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="收款账号">
              <el-input v-model="form.bankAccount" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="资质材料">
              <el-input v-model="materialsText" type="textarea" :rows="2" placeholder="多个材料用逗号分隔，如：营业执照,法人身份证" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="备注">
              <el-input v-model="form.remark" type="textarea" :rows="2" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <el-button @click="formVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm">保存</el-button>
      </template>
    </el-dialog>

    <!-- 详情 -->
    <el-dialog v-model="detailVisible" title="摊主详情" width="820px">
      <template v-if="current">
        <el-descriptions :column="3" border>
          <el-descriptions-item label="摊主编号">{{ current.tenantNo }}</el-descriptions-item>
          <el-descriptions-item label="摊主名称">{{ current.name }}</el-descriptions-item>
          <el-descriptions-item label="类型">{{ current.tenantType }}</el-descriptions-item>
          <el-descriptions-item label="经营品类">{{ current.category }}</el-descriptions-item>
          <el-descriptions-item label="联系人">{{ current.contact }}</el-descriptions-item>
          <el-descriptions-item label="手机号">{{ current.phone }}</el-descriptions-item>
          <el-descriptions-item label="身份证号">{{ current.idCard || '-' }}</el-descriptions-item>
          <el-descriptions-item label="信用代码">{{ current.creditCode || '-' }}</el-descriptions-item>
          <el-descriptions-item label="信用状态">
            <el-tag :type="creditTag(current.creditStatus)" size="small">{{ current.creditStatus }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="开户银行">{{ current.bankName || '-' }}</el-descriptions-item>
          <el-descriptions-item label="收款账号" :span="2">{{ current.bankAccount || '-' }}</el-descriptions-item>
          <el-descriptions-item label="资质材料" :span="3">{{ current.materials.join('、') || '-' }}</el-descriptions-item>
          <el-descriptions-item label="备注" :span="3">{{ current.remark || '-' }}</el-descriptions-item>
        </el-descriptions>

        <div class="detail-title">租摊记录（{{ tenantOrders.length }} 笔）</div>
        <el-table :data="tenantOrders" size="small" border>
          <el-table-column prop="orderNo" label="订单号" width="150" />
          <el-table-column prop="sessionName" label="档期" min-width="140" />
          <el-table-column prop="boothCode" label="摊位" width="80" align="center" />
          <el-table-column prop="receivable" label="应收" width="90" align="right" />
          <el-table-column prop="paidAmount" label="已收" width="90" align="right" />
          <el-table-column prop="status" label="状态" width="90" align="center" />
        </el-table>
      </template>
      <template #footer><el-button @click="detailVisible = false">关闭</el-button></template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import { useBoothStore } from '@/stores/booth'
import {
  CREDIT_STATUSES,
  TENANT_CATEGORIES,
  TENANT_TYPES,
  type BoothTenant,
  type CreditStatus,
  type TenantType,
} from './data/boothData'

const booth = useBoothStore()

const page = ref(1)
const pageSize = ref(10)
const filter = reactive({ keyword: '', tenantType: '' as '' | TenantType, creditStatus: '' as '' | CreditStatus })

const filteredData = computed(() => {
  return booth.tenants.filter(t => {
    const kw = filter.keyword.trim()
    if (kw && ![t.name, t.contact, t.phone, t.tenantNo].some(v => String(v || '').includes(kw))) return false
    if (filter.tenantType && t.tenantType !== filter.tenantType) return false
    if (filter.creditStatus && t.creditStatus !== filter.creditStatus) return false
    return true
  })
})

const pagedData = computed(() => {
  const start = (page.value - 1) * pageSize.value
  return filteredData.value.slice(start, start + pageSize.value)
})

function countBy(status: CreditStatus) {
  return booth.tenants.filter(t => t.creditStatus === status).length
}

function resetFilter() {
  filter.keyword = ''
  filter.tenantType = ''
  filter.creditStatus = ''
  page.value = 1
}

function creditTag(status: CreditStatus): 'success' | 'warning' | 'danger' {
  return status === '正常' ? 'success' : status === '警告' ? 'warning' : 'danger'
}

/* ============ 新增 / 编辑 ============ */

const formVisible = ref(false)
const formRef = ref<FormInstance>()
const materialsText = ref('')

const emptyForm = () => ({
  id: '',
  name: '',
  tenantType: '个人' as TenantType,
  idCard: '',
  creditCode: '',
  category: '古玩字画',
  contact: '',
  phone: '',
  bankName: '',
  bankAccount: '',
  creditStatus: '正常' as CreditStatus,
  remark: '',
})
const form = reactive(emptyForm())

const rules: FormRules = {
  name: [{ required: true, message: '请输入摊主名称', trigger: 'blur' }],
  tenantType: [{ required: true, message: '请选择摊主类型', trigger: 'change' }],
  category: [{ required: true, message: '请选择经营品类', trigger: 'change' }],
  contact: [{ required: true, message: '请输入联系人', trigger: 'blur' }],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1\d{10}$/, message: '手机号格式不正确', trigger: 'blur' },
  ],
}

function openForm(row?: BoothTenant) {
  Object.assign(form, emptyForm())
  materialsText.value = ''
  if (row) {
    Object.assign(form, {
      id: row.id,
      name: row.name,
      tenantType: row.tenantType,
      idCard: row.idCard,
      creditCode: row.creditCode,
      category: row.category,
      contact: row.contact,
      phone: row.phone,
      bankName: row.bankName,
      bankAccount: row.bankAccount,
      creditStatus: row.creditStatus,
      remark: row.remark,
    })
    materialsText.value = row.materials.join(',')
  }
  formVisible.value = true
}

function submitForm() {
  formRef.value?.validate(valid => {
    if (!valid) return
    const duplicate = booth.tenants.find(t => t.phone === form.phone && t.id !== form.id)
    if (duplicate) {
      ElMessage.warning('该手机号已存在摊主档案')
      return
    }
    const materials = materialsText.value.split(/[,，、]/).map(s => s.trim()).filter(Boolean)
    try {
      booth.saveTenant({
        id: form.id || undefined,
        name: form.name,
        tenantType: form.tenantType,
        idCard: form.idCard,
        creditCode: form.creditCode,
        category: form.category,
        contact: form.contact,
        phone: form.phone,
        bankName: form.bankName,
        bankAccount: form.bankAccount,
        materials,
        creditStatus: form.creditStatus,
        remark: form.remark,
      })
      ElMessage.success(form.id ? '摊主档案已更新' : '摊主档案已创建')
      formVisible.value = false
    } catch (e) {
      ElMessage.error(e instanceof Error ? e.message : '保存失败')
    }
  })
}

function changeCredit(row: BoothTenant, status: CreditStatus) {
  const action = status === '黑名单' ? '拉黑' : '恢复'
  ElMessageBox.confirm(
    status === '黑名单'
      ? `确认将【${row.name}】列入黑名单？拉黑后该摊主在所有档期均无法下单。`
      : `确认恢复【${row.name}】的正常信用状态？`,
    '提示',
    { type: 'warning' },
  ).then(() => {
    booth.setCreditStatus(row.id, status)
    ElMessage.success(`${action}成功`)
  }).catch(() => {})
}

/* ============ 详情 ============ */

const detailVisible = ref(false)
const current = ref<BoothTenant | null>(null)
const tenantOrders = computed(() => current.value ? booth.ordersOfTenant(current.value.id) : [])

function openDetail(row: BoothTenant) {
  current.value = row
  detailVisible.value = true
}
</script>

<style scoped>
.page-container { padding: 16px; background: #f5f7fa; min-height: 100% }
.page-header { display: flex; justify-content: space-between; align-items: flex-start; }
.page-title { font-size: 18px; font-weight: 600; color: #303133; margin: 0 0 4px }
.page-subtitle { font-size: 12px; color: #909399; margin: 0 0 16px }
.stats-row { display: flex; gap: 12px; margin-bottom: 12px }
.stat-card { flex: 1; padding: 16px; border-radius: 8px; background: #fff; border: 1px solid #eef0f3; text-align: center }
.stat-num { font-size: 26px; font-weight: 700 }
.stat-label { font-size: 13px; color: #909399; margin-top: 4px }
.stat-card.total .stat-num { color: #409eff }
.stat-card.normal .stat-num { color: #67c23a }
.stat-card.warn .stat-num { color: #e6a23c }
.stat-card.black .stat-num { color: #f56c6c }
.main-card { border-radius: 8px }
.filter-bar { padding: 8px 12px 0; background: #fafbfc; border-radius: 6px; margin-bottom: 12px; border: 1px solid #eef0f3 }
.pagination-container { padding: 16px 0 0; display: flex; justify-content: flex-end }
.sub-text { font-size: 12px; color: #909399 }
.detail-title { font-size: 14px; font-weight: 600; color: #303133; margin: 18px 0 10px }
</style>
