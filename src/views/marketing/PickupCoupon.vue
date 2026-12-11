<template>
  <div class="page-container">
    <!-- 页面标题和说明 -->
    <div class="page-header">
      <div class="header-title">
        <h2>商品提货券</h2>
        <p class="desc">创建商品提货券，设置券模板和数量，顾客可领取后到门店核销提货</p>
      </div>
      <div class="header-actions">
        <el-button type="primary" @click="handleAdd">
          <el-icon><component :is="'Plus'" /></el-icon>创建商品提货券
        </el-button>
        <el-button @click="handleImport">批量导入</el-button>
      </div>
    </div>

    <!-- 统计卡片 -->
    <el-row :gutter="16" class="stats-row">
      <el-col :span="6">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-value">{{ totalCouponCount }}</div>
            <div class="stat-label">提货券总数</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-value" style="color: #409eff">{{ activeCount }}</div>
            <div class="stat-label">进行中</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-value" style="color: #67c23a">{{ totalReceiveCount }}</div>
            <div class="stat-label">已领取</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-value" style="color: #e6a23c">{{ totalUseCount }}</div>
            <div class="stat-label">已使用</div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 筛选区 -->
    <el-card class="filter-card" shadow="never">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="提货券名称">
          <el-input v-model="filterForm.name" placeholder="请输入提货券名称" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="filterForm.status" placeholder="全部状态" clearable style="width: 140px">
            <el-option label="未开始" value="pending" />
            <el-option label="进行中" value="online" />
            <el-option label="已结束" value="ended" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 列表区 -->
    <el-card class="table-card" shadow="never">
      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column type="selection" width="50" align="center" />
        <el-table-column prop="couponName" label="提货券名称" min-width="180">
          <template #default="{ row }">
            <div class="coupon-name">
              <span>{{ row.couponName }}</span>
              <el-tag v-if="row.status === 'online'" type="success" size="small" style="margin-left: 8px">进行中</el-tag>
              <el-tag v-else-if="row.status === 'pending'" type="info" size="small" style="margin-left: 8px">未开始</el-tag>
              <el-tag v-else type="danger" size="small" style="margin-left: 8px">已结束</el-tag>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="goodsName" label="关联商品" width="120" />
        <el-table-column prop="amount" label="价格(元)" width="100" align="center">
          <template #default="{ row }">
            <span class="price">¥{{ row.amount.toFixed(2) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="totalCount" label="发放总量" width="100" align="center" />
        <el-table-column prop="receiveCount" label="已领取" width="100" align="center" />
        <el-table-column prop="useCount" label="已使用" width="100" align="center" />
        <el-table-column label="使用率" width="120" align="center">
          <template #default="{ row }">
            <el-progress :percentage="row.totalCount > 0 ? Math.round(row.useCount / row.totalCount * 100) : 0" :color="progressColor" />
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="170" />
        <el-table-column label="操作" width="240" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row)">编辑</el-button>
            <el-button v-if="row.status === 'online'" type="danger" link size="small" @click="handleOffline(row)">下架</el-button>
            <el-button v-if="row.status === 'pending'" type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-container">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="filteredData.length"
          layout="total, sizes, prev, pager, next, jumper"
          background
        />
      </div>
    </el-card>

    <!-- 创建/编辑提货券对话框 -->
    <el-dialog v-model="formVisible" :title="isEdit ? '编辑商品提货券' : '创建商品提货券'" width="780px" :close-on-click-modal="false">
      <el-form :model="form" label-width="120px" :rules="rules" ref="formRef">
        <el-form-item label="* 提货券名称" prop="couponName">
          <el-input v-model="form.couponName" placeholder="请输入提货券名称，如：新年礼盒提货券" maxlength="50" show-word-limit />
        </el-form-item>
        
        <el-divider content-position="left">券模板设置</el-divider>
        
        <el-form-item label="* 券模板" prop="goodsName">
          <div class="template-toolbar">
            <span class="form-tip">选择已有券模板或创建自定义模板</span>
            <el-button type="primary" link size="small" @click="handleAddTemplate">
              <el-icon><component :is="'Plus'" /></el-icon>新增模板
            </el-button>
          </div>
          <div class="coupon-templates">
            <div 
              v-for="template in couponTemplates" 
              :key="template.id"
              class="template-item"
              :class="{ selected: form.goodsName === template.name }"
              @click="selectTemplate(template)"
            >
              <div class="template-preview">
                <el-icon :size="48" :color="template.color"><component :is="template.icon" /></el-icon>
                <span class="template-name">{{ template.name }}</span>
              </div>
              <div class="template-footer">
                <el-tag size="small" :type="form.goodsName === template.name ? 'success' : 'info'">
                  {{ form.goodsName === template.name ? '已选' : '选择' }}
                </el-tag>
                <el-tooltip v-if="template.isCustom" content="删除模板" placement="top">
                  <el-icon size="14" class="delete-icon" @click.stop="handleDeleteTemplate(template)">
                    <component :is="'Close'" />
                  </el-icon>
                </el-tooltip>
              </div>
            </div>
          </div>
        </el-form-item>

        <el-form-item label="商品描述">
          <el-input 
            v-model="form.description" 
            type="textarea" 
            :rows="3" 
            placeholder="请输入商品描述，顾客领取时将展示此信息"
            maxlength="200" 
            show-word-limit 
          />
        </el-form-item>
        
        <el-divider content-position="left">价格与数量设置</el-divider>

        <el-form-item label="* 价格(元)" prop="amount">
          <el-input-number 
            v-model="form.amount" 
            :min="0.01" 
            :max="100000" 
            :precision="2"
            :step="0.01"
            style="width: 200px"
          />
          <div class="form-tip">价格必填，支持输入 0.01 ~ 100000 以内的数字</div>
        </el-form-item>

        <el-form-item label="* 数量" prop="totalCount">
          <el-input-number 
            v-model="form.totalCount" 
            :min="1" 
            :max="10000"
            :step="10"
            style="width: 200px"
          />
          <div class="form-tip">默认1张，支持增加，数量支持输入 1 ~ 10000 的数字</div>
        </el-form-item>

        <el-divider content-position="left">有效期设置</el-divider>

        <el-form-item label="有效期类型">
          <el-radio-group v-model="form.validityType">
            <el-radio value="permanent">长期有效</el-radio>
            <el-radio value="fixed">固定时段</el-radio>
          </el-radio-group>
        </el-form-item>

        <el-form-item v-if="form.validityType === 'fixed'" label="* 开始时间" prop="startTime">
          <el-date-picker 
            v-model="form.startTime" 
            type="datetime" 
            placeholder="选择开始时间" 
            style="width: 250px"
          />
        </el-form-item>

        <el-form-item v-if="form.validityType === 'fixed'" label="* 结束时间" prop="endTime">
          <el-date-picker 
            v-model="form.endTime" 
            type="datetime" 
            placeholder="选择结束时间" 
            style="width: 250px"
          />
        </el-form-item>

        <el-divider content-position="left">核销设置</el-divider>

        <el-form-item label="适用门店">
          <el-select v-model="form.stores" multiple placeholder="选择适用门店" style="width: 100%">
            <el-option label="全部门店" value="all" />
            <el-option label="洋湖水街店" value="store1" />
            <el-option label="洋湖水街海底捞火锅" value="store2" />
            <el-option label="洋湖水街-海底捞火锅" value="store3" />
          </el-select>
        </el-form-item>

        <el-form-item label="核销方式">
          <el-radio-group v-model="form.writeOffType">
            <el-radio value="code">扫码核销</el-radio>
            <el-radio value="code_manual">扫码+手动输入</el-radio>
          </el-radio-group>
        </el-form-item>

        <el-form-item label="核销有效期">
          <el-input-number v-model="form.validDays" :min="1" :max="365" style="width: 150px" />
          <span style="margin-left: 10px">天内有效</span>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="formVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">{{ isEdit ? '保存修改' : '创建提货券' }}</el-button>
      </template>
    </el-dialog>

    <!-- 提货券详情对话框 -->
    <el-dialog v-model="detailVisible" title="提货券详情" width="750px">
      <el-descriptions v-if="currentItem" :column="2" border>
        <el-descriptions-item label="提货券名称" :span="2">{{ currentItem.couponName }}</el-descriptions-item>
        <el-descriptions-item label="关联商品">{{ currentItem.goodsName }}</el-descriptions-item>
        <el-descriptions-item label="价格">¥{{ currentItem.amount.toFixed(2) }}</el-descriptions-item>
        <el-descriptions-item label="发放总量">{{ currentItem.totalCount }}</el-descriptions-item>
        <el-descriptions-item label="已领取">{{ currentItem.receiveCount }}</el-descriptions-item>
        <el-descriptions-item label="已使用">{{ currentItem.useCount }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="getStatusType(currentItem.status)">{{ getStatusText(currentItem.status) }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="创建时间" :span="2">{{ currentItem.createTime }}</el-descriptions-item>
      </el-descriptions>
      
      <el-divider content-position="left">提货券使用流程</el-divider>
      <div class="usage-flow">
        <el-steps :active="4" finish-status="success" simple>
          <el-step title="管理员创建" description="选择模板/设置价格数量" />
          <el-step title="上架发放" description="顾客通过小程序领取" />
          <el-step title="顾客出示" description="到门店出示提货码" />
          <el-step title="门店核销" description="扫码确认发放商品" />
          <el-step title="完成结算" description="核销记录可追溯" />
        </el-steps>
        <div class="flow-tips">
          <el-alert type="info" show-icon :closable="false">
            <template #title>
              <span>流程说明：顾客在小程序领取提货券后，到门店出示提货二维码，门店工作人员扫码核销后完成商品发放。支持跨门店核销。</span>
            </template>
          </el-alert>
        </div>
      </div>
      
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
        <el-button type="primary" @click="handleViewUsage(currentItem)">查看核销记录</el-button>
      </template>
    </el-dialog>

    <!-- 核销记录对话框 -->
    <el-dialog v-model="usageVisible" title="提货券核销记录" width="700px">
      <el-table :data="usageRecords" border>
        <el-table-column prop="orderNo" label="订单编号" width="200" />
        <el-table-column prop="customerName" label="顾客" width="100" />
        <el-table-column prop="phone" label="手机号" width="120" />
        <el-table-column prop="store" label="核销门店" width="150" />
        <el-table-column prop="operator" label="操作员" width="80" />
        <el-table-column prop="writeOffTime" label="核销时间" width="170" />
        <el-table-column label="状态" width="80" align="center">
          <template #default="{ row }">
            <el-tag type="success" size="small">已核销</el-tag>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, h } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import { Plus, Box, Gift, ShoppingBag, Star, Basket } from '@element-plus/icons-vue'

// 券模板配置
interface CouponTemplate {
  id: string; name: string; icon: string; color: string; isCustom?: boolean;
}

const couponTemplates = ref<CouponTemplate[]>([
  { id: 't1', name: '礼盒', icon: 'Gift', color: '#ff6b6b' },
  { id: 't2', name: '购物袋', icon: 'ShoppingBag', color: '#4ecdc4' },
  { id: 't3', name: '商品', icon: 'Box', color: '#45b7d1' },
  { id: 't4', name: '生鲜', icon: 'Basket', color: '#96ceb4' },
  { id: 't5', name: '礼品卡', icon: 'Star', color: '#ffeaa7' },
])

function handleAddTemplate() {
  ElMessageBox.prompt('请输入模板名称', '新增券模板', {
    inputPattern: /.+/,
    inputErrorMessage: '模板名称不能为空'
  }).then(({ value }) => {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#f5a623', '#9b59b6', '#1abc9c']
    couponTemplates.value.push({
      id: 't' + Date.now(),
      name: value,
      icon: 'Box',
      color: colors[Math.floor(Math.random() * colors.length)],
      isCustom: true
    })
    ElMessage.success('模板添加成功')
  }).catch(() => {})
}

function handleDeleteTemplate(template: CouponTemplate) {
  ElMessageBox.confirm(`确认删除模板【${template.name}】吗？`, '提示', {
    type: 'warning',
    content: '删除后使用该模板的提货券将显示为自定义商品'
  }).then(() => {
    couponTemplates.value = couponTemplates.value.filter(t => t.id !== template.id)
    if (form.goodsName === template.name) form.goodsName = ''
    ElMessage.success('模板删除成功')
  }).catch(() => {})
}

interface PickupCouponItem {
  id: string
  couponName: string
  goodsName: string
  description: string
  amount: number
  totalCount: number
  receiveCount: number
  useCount: number
  status: string
  validityType: string
  startTime?: string
  endTime?: string
  stores: string[]
  writeOffType: string
  validDays: number
  createTime: string
}

const tableData = ref<PickupCouponItem[]>([
  { 
    id: '1', 
    couponName: '新年礼盒提货券', 
    goodsName: '礼盒', 
    description: '精选年货大礼包，包含坚果、糖果、茶叶等，适合走亲戚送礼', 
    amount: 298.00, 
    totalCount: 500, 
    receiveCount: 356, 
    useCount: 189, 
    status: 'online', 
    validityType: 'fixed',
    startTime: '2026-01-01 00:00:00',
    endTime: '2026-02-28 23:59:59',
    stores: ['all'],
    writeOffType: 'code',
    validDays: 30,
    createTime: '2025-12-15 10:00:00' 
  },
  { 
    id: '2', 
    couponName: '中秋月饼提货券', 
    goodsName: '礼盒', 
    description: '品牌月饼礼盒，包含蛋黄白莲蓉、双黄白莲蓉等经典口味', 
    amount: 198.00, 
    totalCount: 300, 
    receiveCount: 280, 
    useCount: 265, 
    status: 'online', 
    validityType: 'fixed',
    startTime: '2026-08-01 00:00:00',
    endTime: '2026-09-30 23:59:59',
    stores: ['all'],
    writeOffType: 'code',
    validDays: 15,
    createTime: '2026-07-01 14:30:00' 
  },
  { 
    id: '3', 
    couponName: '生鲜购物袋提货券', 
    goodsName: '购物袋', 
    description: '新鲜水果、蔬菜、海鲜等生鲜商品提货券', 
    amount: 50.00, 
    totalCount: 1000, 
    receiveCount: 567, 
    useCount: 234, 
    status: 'online', 
    validityType: 'permanent',
    stores: ['store1', 'store2'],
    writeOffType: 'code_manual',
    validDays: 7,
    createTime: '2026-06-10 09:15:00' 
  },
  { 
    id: '4', 
    couponName: '品牌商品提货券', 
    goodsName: '商品', 
    description: '指定品牌商品提货券，可在全渠道使用', 
    amount: 500.00, 
    totalCount: 200, 
    receiveCount: 45, 
    useCount: 12, 
    status: 'pending', 
    validityType: 'fixed',
    startTime: '2026-08-01 00:00:00',
    endTime: '2026-12-31 23:59:59',
    stores: ['all'],
    writeOffType: 'code',
    validDays: 30,
    createTime: '2026-07-20 16:45:00' 
  },
  { 
    id: '5', 
    couponName: '购物卡提货券', 
    goodsName: '礼品卡', 
    description: '电子购物卡提货券，面值100元', 
    amount: 100.00, 
    totalCount: 2000, 
    receiveCount: 1234, 
    useCount: 987, 
    status: 'online', 
    validityType: 'permanent',
    stores: ['all'],
    writeOffType: 'code',
    validDays: 1,
    createTime: '2026-05-15 11:20:00' 
  },
])

// 统计数据
const totalCouponCount = computed(() => tableData.value.length)
const activeCount = computed(() => tableData.value.filter(i => i.status === 'online').length)
const totalReceiveCount = computed(() => tableData.value.reduce((sum, i) => sum + i.receiveCount, 0))
const totalUseCount = computed(() => tableData.value.reduce((sum, i) => sum + i.useCount, 0))

// 进度条颜色
const progressColor = (percentage: number) => {
  if (percentage < 30) return '#f56c6c'
  if (percentage < 70) return '#e6a23c'
  return '#67c23a'
}

// 筛选
const filterForm = reactive({
  name: '',
  status: ''
})
const currentPage = ref(1)
const pageSize = ref(10)

const filteredData = computed(() => {
  let list = tableData.value
  if (filterForm.name) list = list.filter(i => i.couponName.includes(filterForm.name))
  if (filterForm.status) list = list.filter(i => i.status === filterForm.status)
  return list
})

function handleSearch() {
  currentPage.value = 1
  ElMessage.success('筛选成功')
}
function handleReset() {
  filterForm.name = ''
  filterForm.status = ''
  ElMessage.success('已重置筛选条件')
}

// 表单相关
const formVisible = ref(false)
const isEdit = ref(false)
const formRef = ref<FormInstance>()
const usageVisible = ref(false)

const form = reactive({
  couponName: '',
  goodsName: '',
  description: '',
  amount: 0.01,
  totalCount: 1,
  validityType: 'permanent',
  startTime: '',
  endTime: '',
  stores: [] as string[],
  writeOffType: 'code',
  validDays: 30
})

const rules: FormRules = {
  couponName: [{ required: true, message: '请输入提货券名称', trigger: 'blur' }],
  goodsName: [{ required: true, message: '请选择券模板', trigger: 'change' }],
  amount: [{ required: true, message: '请输入价格', trigger: 'blur' }, { type: 'number', min: 0.01, max: 100000, message: '价格范围 0.01 ~ 100000', trigger: 'blur' }],
  totalCount: [{ required: true, message: '请输入数量', trigger: 'blur' }, { type: 'number', min: 1, max: 10000, message: '数量范围 1 ~ 10000', trigger: 'blur' }],
  startTime: [{ required: true, message: '请选择开始时间', trigger: 'change' }],
  endTime: [{ required: true, message: '请选择结束时间', trigger: 'change' }],
}

function selectTemplate(template: typeof couponTemplates[0]) {
  form.goodsName = template.name
}

function handleAdd() {
  isEdit.value = false
  Object.assign(form, {
    couponName: '',
    goodsName: '',
    description: '',
    amount: 0.01,
    totalCount: 1,
    validityType: 'permanent',
    startTime: '',
    endTime: '',
    stores: [],
    writeOffType: 'code',
    validDays: 30
  })
  formVisible.value = true
}

const detailVisible = ref(false)
const currentItem = ref<PickupCouponItem | null>(null)

function handleView(row: PickupCouponItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleEdit(row: PickupCouponItem) {
  isEdit.value = true
  Object.assign(form, {
    couponName: row.couponName,
    goodsName: row.goodsName,
    description: row.description,
    amount: row.amount,
    totalCount: row.totalCount,
    validityType: row.validityType,
    startTime: row.startTime || '',
    endTime: row.endTime || '',
    stores: [...row.stores],
    writeOffType: row.writeOffType,
    validDays: row.validDays
  })
  formVisible.value = true
}

function handleOffline(row: PickupCouponItem) {
  ElMessageBox.confirm(`确认下架提货券【${row.couponName}】吗？`, '提示', { 
    type: 'warning',
    content: '下架后顾客将无法领取该提货券'
  })
    .then(() => {
      const index = tableData.value.findIndex(item => item.id === row.id)
      if (index !== -1) {
        tableData.value[index].status = 'ended'
        ElMessage.success('下架成功')
      }
    })
    .catch(() => {})
}

function handleDelete(row: PickupCouponItem) {
  ElMessageBox.confirm(`确认删除提货券【${row.couponName}】吗？`, '提示', { 
    type: 'warning',
    content: '删除后无法恢复'
  })
    .then(() => {
      tableData.value = tableData.value.filter(item => item.id !== row.id)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

async function handleSubmit() {
  try {
    await formRef.value?.validate()
  } catch {
    ElMessage.warning('请完善表单信息')
    return
  }

  if (isEdit.value) {
    const index = tableData.value.findIndex(item => item.couponName === form.couponName)
    if (index !== -1) {
      tableData.value[index] = { 
        ...tableData.value[index], 
        couponName: form.couponName,
        goodsName: form.goodsName,
        description: form.description,
        amount: form.amount,
        totalCount: form.totalCount,
        validityType: form.validityType,
        startTime: form.startTime,
        endTime: form.endTime,
        stores: form.stores,
        writeOffType: form.writeOffType,
        validDays: form.validDays
      }
      ElMessage.success('编辑成功')
    }
  } else {
    tableData.value.unshift({
      id: String(Date.now()),
      couponName: form.couponName,
      goodsName: form.goodsName,
      description: form.description,
      amount: form.amount,
      totalCount: form.totalCount,
      receiveCount: 0,
      useCount: 0,
      status: form.validityType === 'fixed' && form.startTime && new Date(form.startTime) > new Date() ? 'pending' : 'online',
      validityType: form.validityType,
      startTime: form.startTime,
      endTime: form.endTime,
      stores: form.stores,
      writeOffType: form.writeOffType,
      validDays: form.validDays,
      createTime: new Date().toLocaleString('zh-CN')
    })
    ElMessage.success('创建提货券成功')
  }
  formVisible.value = false
}

function handleImport() {
  ElMessage.info('批量导入功能开发中...')
}

function getStatusType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  const types: Record<string, 'primary' | 'success' | 'info' | 'warning' | 'danger'> = {
    pending: 'info',
    online: 'success',
    ended: 'danger',
  }
  return types[status] || 'info'
}

function getStatusText(status: string) {
  const texts: Record<string, string> = {
    pending: '未开始',
    online: '进行中',
    ended: '已结束',
  }
  return texts[status] || status
}

// 核销记录
const usageRecords = ref([
  { orderNo: 'PO20260101001', customerName: '张三', phone: '138****1234', store: '洋湖水街店', operator: '李店长', writeOffTime: '2026-01-15 10:30:00' },
  { orderNo: 'PO20260101002', customerName: '李四', phone: '139****5678', store: '洋湖水街海底捞火锅', operator: '王店员', writeOffTime: '2026-01-16 14:20:00' },
  { orderNo: 'PO20260101003', customerName: '王五', phone: '137****9012', store: '洋湖水街店', operator: '赵店长', writeOffTime: '2026-01-17 09:15:00' },
])

function handleViewUsage(item: PickupCouponItem | null) {
  usageVisible.value = true
}
</script>

<style scoped lang="scss">
.page-container {
  padding: 20px;
  background: #f5f7fa;
  min-height: calc(100vh - 140px);
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
  
  .header-title {
    h2 {
      margin: 0 0 8px;
      color: #303133;
    }
    .desc {
      color: #909399;
      font-size: 14px;
      margin: 0;
    }
  }
  
  .header-actions {
    display: flex;
    gap: 10px;
  }
}

.stats-row {
  margin-bottom: 16px;
  
  .stat-card {
    .stat-content {
      text-align: center;
      
      .stat-value {
        font-size: 32px;
        font-weight: bold;
        color: #303133;
      }
      .stat-label {
        margin-top: 8px;
        color: #909399;
        font-size: 14px;
      }
    }
  }
}

.filter-card {
  margin-bottom: 16px;
}

.table-card {
  .coupon-name {
    display: flex;
    align-items: center;
  }
  
  .price {
    color: #f56c6c;
    font-weight: bold;
  }
  
  .pagination-container {
    margin-top: 16px;
    display: flex;
    justify-content: flex-end;
  }
}

.coupon-templates {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  
  .template-item {
    border: 2px solid #e4e7ed;
    border-radius: 8px;
    padding: 12px;
    cursor: pointer;
    transition: all 0.3s;
    text-align: center;
    min-width: 100px;
    
    &:hover {
      border-color: #409eff;
      box-shadow: 0 2px 12px rgba(64, 158, 255, 0.2);
    }
    
    &.selected {
      border-color: #409eff;
      background: #ecf5ff;
    }
    
    .template-preview {
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-bottom: 8px;
      
      .template-name {
        margin-top: 8px;
        font-size: 14px;
        color: #606266;
      }
    }

    .template-footer {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;

      .delete-icon {
        color: #f56c6c;
        cursor: pointer;
        opacity: 0.6;
        transition: opacity 0.2s;

        &:hover {
          opacity: 1;
        }
      }
    }
  }
}

.template-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;

  .form-tip {
    margin-top: 0;
  }
}

.form-tip {
  color: #909399;
  font-size: 12px;
  margin-top: 4px;
}

.usage-flow {
  padding: 16px 0;

  .flow-tips {
    margin-top: 16px;
  }
}
</style>
