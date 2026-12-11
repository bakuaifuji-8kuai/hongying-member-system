<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" class="filter-form">
        <el-form-item label="活动时间">
          <el-date-picker
            v-model="filterTime"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            style="width: 260px"
          />
        </el-form-item>
        <el-form-item label="券名称">
          <el-input v-model="filterName" placeholder="请输入券名称" style="width: 160px" clearable />
        </el-form-item>
        <el-form-item label="活动编码">
          <el-input v-model="filterCode" placeholder="请输入活动编码" style="width: 160px" clearable />
        </el-form-item>
        <el-form-item label="活动业态">
          <el-select v-model="filterBusiness" placeholder="全部" style="width: 120px" clearable>
            <el-option label="全部" value="" />
            <el-option label="购百" value="购百" />
            <el-option label="超市" value="超市" />
          </el-select>
        </el-form-item>
        <el-form-item label="活动门店">
          <el-select v-model="filterStore" placeholder="全部" style="width: 130px" clearable>
            <el-option label="全部" value="" />
            <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
            <el-option label="洋湖水街-麦当劳" value="洋湖水街-麦当劳" />
            <el-option label="洋湖水街-罗森" value="洋湖水街-罗森" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="filterStatus" placeholder="全部" style="width: 120px" clearable>
            <el-option label="全部" value="" />
            <el-option label="待发布" value="待发布" />
            <el-option label="进行中" value="进行中" />
            <el-option label="已结束" value="已结束" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <el-tabs v-model="activeTab" class="content-tabs">
      <el-tab-pane label="全部" name="all" />
      <el-tab-pane label="待发布" name="待发布" />
      <el-tab-pane label="进行中" name="进行中" />
      <el-tab-pane label="已结束" name="已结束" />
    </el-tabs>

    <div class="action-bar">
      <el-button type="primary" @click="handleCreate">新增团抵券</el-button>
    </div>

    <div class="table-container">
      <el-table :data="pagedData" v-loading="loading" stripe>
        <el-table-column label="券名称" min-width="220" show-overflow-tooltip>
          <template #default="{ row }">
            <div class="voucher-name-cell">
              <el-image
                :src="row.image"
                class="voucher-thumb"
                fit="cover"
                :preview-src-list="[row.image]"
                preview-teleported
              />
              <div class="voucher-info">
                <div class="voucher-title">{{ row.name }}</div>
                <div class="voucher-code">{{ row.code }}</div>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="活动规则" min-width="220" show-overflow-tooltip>
          <template #default="{ row }">
            <div class="rule-list">
              <span
                v-for="(rule, idx) in row.rules"
                :key="idx"
                class="rule-tag"
              >团{{ rule.threshold }}抵{{ rule.discount }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="businessType" label="活动业态" width="100" align="center">
          <template #default="{ row }">
            <el-tag size="small">{{ row.businessType }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="store" label="活动门店" width="160" show-overflow-tooltip />
        <el-table-column prop="activityTime" label="活动时间" width="200" />
        <el-table-column label="领取/使用" width="140" align="center">
          <template #default="{ row }">
            <div class="data-cell">
              <div>领取：<span class="data-num">{{ row.received }}</span></div>
              <div>使用：<span class="data-num">{{ row.used }}</span></div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="90" align="center">
          <template #default="{ row }">
            <el-tag :type="statusTagType(row.status)" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="creator" label="创建人" width="100" />
        <el-table-column prop="createTime" label="创建时间" width="170" />
        <el-table-column label="操作" width="260" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
            <el-button
              v-if="row.status === '待发布'"
              type="warning" link size="small"
              @click="handleEdit(row)"
            >编辑</el-button>
            <el-button
              v-if="row.status === '待发布'"
              type="success" link size="small"
              @click="handlePublish(row)"
            >发布</el-button>
            <el-button
              v-if="row.status === '进行中'"
              type="danger" link size="small"
              @click="handleEnd(row)"
            >结束</el-button>
            <el-button
              v-if="row.status === '待发布'"
              type="danger" link size="small"
              @click="handleDelete(row)"
            >删除</el-button>
            <el-dropdown v-else-if="row.status !== '待发布'" @command="(cmd: string) => handleMore(cmd, row)">
              <el-button type="info" link size="small">更多</el-button>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="copy">复制</el-dropdown-item>
                  <el-dropdown-item command="export">导出数据</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </template>
        </el-table-column>
      </el-table>
    </div>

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
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'

const router = useRouter()

const loading = ref(false)
const currentPage = ref(1)
const pageSize = ref(10)

const filterTime = ref<string>('')
const filterName = ref('')
const filterCode = ref('')
const filterBusiness = ref('')
const filterStore = ref('')
const filterStatus = ref('')

const activeTab = ref('all')

interface VoucherRule {
  threshold: number
  discount: number
}

interface GroupVoucherItem {
  id: number
  name: string
  code: string
  image: string
  rules: VoucherRule[]
  businessType: string
  store: string
  activityTime: string
  received: number
  used: number
  status: string
  creator: string
  createTime: string
}

const STORAGE_KEY = 'groupVouchers'

const defaultImages = [
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=group%20voucher%20coupon%20ticket%20template%20orange%20minimalist&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=promotion%20coupon%20voucher%20template%20blue%20minimalist&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=shopping%20mall%20group%20voucher%20template%20red&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=discount%20voucher%20coupon%20yellow%20template&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=group%20buy%20voucher%20green%20promotion%20template&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=festival%20voucher%20pink%20template&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=shopping%20coupon%20purple%20minimalist%20template&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=supermarket%20voucher%20coupon%20template&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=member%20voucher%20golden%20template&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=festive%20coupon%20red%20template%20minimalist&image_size=square',
]

const defaultData: GroupVoucherItem[] = [
  {
    id: 1, name: '周末团500抵50券', code: 'TD202607001', image: defaultImages[0],
    rules: [{ threshold: 500, discount: 50 }],
    businessType: '购百', store: '全部门店',
    activityTime: '2026-07-19 至 2026-07-28',
    received: 328, used: 156, status: '进行中', creator: 'admin',
    createTime: '2026-07-15 10:30:00',
  },
  {
    id: 2, name: '夏日团购满减券', code: 'TD202607002', image: defaultImages[1],
    rules: [
      { threshold: 500, discount: 30 },
      { threshold: 1000, discount: 80 },
      { threshold: 2000, discount: 200 },
    ],
    businessType: '购百', store: '洋湖水街-瑞幸咖啡',
    activityTime: '2026-07-20 至 2026-08-10',
    received: 1520, used: 680, status: '进行中', creator: '张三',
    createTime: '2026-07-18 14:20:00',
  },
  {
    id: 3, name: '超市团购满减券', code: 'TD202607003', image: defaultImages[2],
    rules: [
      { threshold: 100, discount: 10 },
      { threshold: 300, discount: 40 },
    ],
    businessType: '超市', store: '洋湖水街-麦当劳',
    activityTime: '2026-07-15 至 2026-07-31',
    received: 860, used: 420, status: '进行中', creator: '李四',
    createTime: '2026-07-12 09:15:00',
  },
  {
    id: 4, name: '中秋团圆团抵券', code: 'TD202609001', image: defaultImages[3],
    rules: [
      { threshold: 500, discount: 60 },
      { threshold: 1000, discount: 150 },
    ],
    businessType: '购百', store: '全部门店',
    activityTime: '2026-09-08 至 2026-09-18',
    received: 0, used: 0, status: '待发布', creator: 'admin',
    createTime: '2026-07-25 16:45:00',
  },
  {
    id: 5, name: '国庆团购大礼包', code: 'TD202610001', image: defaultImages[4],
    rules: [
      { threshold: 1000, discount: 120 },
      { threshold: 2000, discount: 280 },
      { threshold: 5000, discount: 800 },
    ],
    businessType: '购百', store: '洋湖水街-罗森',
    activityTime: '2026-10-01 至 2026-10-07',
    received: 0, used: 0, status: '待发布', creator: '张三',
    createTime: '2026-07-28 11:00:00',
  },
  {
    id: 6, name: '生鲜团500抵50', code: 'TD202606001', image: defaultImages[5],
    rules: [{ threshold: 500, discount: 50 }],
    businessType: '超市', store: '全部门店',
    activityTime: '2026-06-01 至 2026-06-15',
    received: 450, used: 320, status: '已结束', creator: '李四',
    createTime: '2026-05-25 10:00:00',
  },
  {
    id: 7, name: '618团抵券', code: 'TD202604001', image: defaultImages[6],
    rules: [
      { threshold: 200, discount: 25 },
      { threshold: 500, discount: 80 },
      { threshold: 1000, discount: 200 },
    ],
    businessType: '购百', store: '全部门店',
    activityTime: '2026-04-01 至 2026-06-20',
    received: 2100, used: 1850, status: '已结束', creator: 'admin',
    createTime: '2026-03-25 09:30:00',
  },
  {
    id: 8, name: '会员专享团抵券', code: 'TD202607004', image: defaultImages[7],
    rules: [
      { threshold: 300, discount: 40 },
      { threshold: 600, discount: 100 },
    ],
    businessType: '购百', store: '洋湖水街-瑞幸咖啡',
    activityTime: '2026-07-22 至 2026-08-22',
    received: 680, used: 310, status: '进行中', creator: '王五',
    createTime: '2026-07-20 15:10:00',
  },
  {
    id: 9, name: '服装团购满减券', code: 'TD202607005', image: defaultImages[8],
    rules: [
      { threshold: 200, discount: 20 },
      { threshold: 500, discount: 60 },
      { threshold: 1500, discount: 200 },
    ],
    businessType: '购百', store: '洋湖水街-麦当劳',
    activityTime: '2026-07-10 至 2026-08-10',
    received: 1250, used: 620, status: '进行中', creator: '赵六',
    createTime: '2026-07-08 13:25:00',
  },
  {
    id: 10, name: '中秋超市团抵券', code: 'TD202609002', image: defaultImages[9],
    rules: [
      { threshold: 200, discount: 30 },
      { threshold: 500, discount: 80 },
    ],
    businessType: '超市', store: '全部门店',
    activityTime: '2026-09-10 至 2026-09-20',
    received: 0, used: 0, status: '待发布', creator: 'admin',
    createTime: '2026-07-30 17:00:00',
  },
]

const tableData = ref<GroupVoucherItem[]>([])

onMounted(() => {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved) {
    try {
      tableData.value = JSON.parse(saved)
    } catch {
      tableData.value = [...defaultData]
      saveData()
    }
  } else {
    tableData.value = [...defaultData]
    saveData()
  }
})

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tableData.value))
}

const filteredData = computed(() => {
  return tableData.value.filter((item) => {
    if (activeTab.value !== 'all' && item.status !== activeTab.value) return false
    if (filterName.value && !item.name.includes(filterName.value)) return false
    if (filterCode.value && !item.code.includes(filterCode.value)) return false
    if (filterBusiness.value && item.businessType !== filterBusiness.value) return false
    if (filterStore.value && item.store !== filterStore.value) return false
    if (filterStatus.value && item.status !== filterStatus.value) return false
    if (filterTime.value && filterTime.value.length === 2) {
      const [start, end] = filterTime.value
      const [activityStart, activityEnd] = item.activityTime.split(' 至 ')
      if (activityEnd < start || activityStart > end) return false
    }
    return true
  })
})

const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredData.value.slice(start, start + pageSize.value)
})

function statusTagType(status: string) {
  switch (status) {
    case '待发布': return 'info'
    case '进行中': return 'success'
    case '已结束': return 'danger'
    default: return ''
  }
}

function handleSearch() {
  loading.value = true
  setTimeout(() => { loading.value = false }, 300)
}

function handleReset() {
  filterTime.value = ''
  filterName.value = ''
  filterCode.value = ''
  filterBusiness.value = ''
  filterStore.value = ''
  filterStatus.value = ''
  activeTab.value = 'all'
  currentPage.value = 1
}

function handleCreate() {
  router.push('/marketing/group-voucher-create')
}

function handleView(row: GroupVoucherItem) {
  ElMessage.info(`查看团抵券：${row.name}`)
}

function handleEdit(row: GroupVoucherItem) {
  router.push(`/marketing/group-voucher-create?id=${row.id}`)
}

function handlePublish(row: GroupVoucherItem) {
  ElMessageBox.confirm(`确认发布团抵券【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      row.status = '进行中'
      saveData()
      ElMessage.success('发布成功')
    }).catch(() => {})
}

function handleEnd(row: GroupVoucherItem) {
  ElMessageBox.confirm(`确认结束团抵券【${row.name}】吗?结束后不可恢复。`, '提示', { type: 'warning' })
    .then(() => {
      row.status = '已结束'
      saveData()
      ElMessage.success('已结束')
    }).catch(() => {})
}

function handleDelete(row: GroupVoucherItem) {
  ElMessageBox.confirm(`确认删除团抵券【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter((i) => i.id !== row.id)
      saveData()
      ElMessage.success('删除成功')
    }).catch(() => {})
}

function handleMore(command: string, row: GroupVoucherItem) {
  if (command === 'copy') {
    const newItem: GroupVoucherItem = {
      ...row,
      id: Date.now(),
      name: `${row.name}_副本`,
      code: `TD${Date.now()}`,
      received: 0,
      used: 0,
      status: '待发布',
      createTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
    }
    tableData.value.unshift(newItem)
    saveData()
    ElMessage.success('复制成功')
  } else if (command === 'export') {
    ElMessage.success(`正在导出【${row.name}】数据`)
  }
}
</script>

<style scoped lang="scss">
.filter-bar {
  background: #fff;
  padding: 16px 20px 0;
  border-radius: 4px;
  margin-bottom: 12px;
}

.content-tabs {
  background: #fff;
  padding: 0 20px;
  border-radius: 4px 4px 0 0;

  :deep(.el-tabs__header) {
    margin-bottom: 0;
  }
}

.action-bar {
  background: #fff;
  padding: 12px 20px;
  display: flex;
  gap: 10px;
}

.table-container {
  background: #fff;
  padding: 0 20px 16px;
  border-radius: 0 0 4px 4px;
}

.voucher-name-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.voucher-thumb {
  width: 44px;
  height: 44px;
  border-radius: 4px;
  flex-shrink: 0;
  border: 1px solid #ebeef5;
}

.voucher-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.voucher-title {
  font-size: 14px;
  font-weight: 500;
  color: #303133;
}

.voucher-code {
  font-size: 12px;
  color: #909399;
}

.rule-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.rule-tag {
  display: inline-block;
  padding: 2px 8px;
  font-size: 12px;
  color: #e6a23c;
  background: #fdf6ec;
  border: 1px solid #faecd8;
  border-radius: 3px;
}

.data-cell {
  font-size: 13px;
  color: #606266;
  line-height: 1.6;
}

.data-num {
  color: #303133;
  font-weight: 600;
}

.pagination-container {
  background: #fff;
  padding: 16px 20px;
  margin-top: 12px;
  border-radius: 4px;
  display: flex;
  justify-content: flex-end;
}
</style>