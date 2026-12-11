<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">投诉管理</h2>
      <p class="page-subtitle">会员投诉与运营代客投诉的受理、跟进与处理结果查看，支持催办提醒</p>
    </div>

    <!-- 筛选区 -->
    <el-card shadow="never" class="filter-card">
      <el-form inline>
        <el-form-item label="状态">
          <el-select v-model="filter.status" placeholder="全部" clearable style="width: 130px" @change="loadList">
            <el-option label="已提交" value="已提交" />
            <el-option label="已处理" value="已处理" />
            <el-option label="已完成" value="已完成" />
          </el-select>
        </el-form-item>
        <el-form-item label="来源">
          <el-select v-model="filter.source" placeholder="全部" clearable style="width: 130px" @change="loadList">
            <el-option label="会员投诉" value="会员投诉" />
            <el-option label="运营提交" value="运营提交" />
          </el-select>
        </el-form-item>
        <el-form-item label="关键字">
          <el-input v-model="filter.keyword" placeholder="单号/会员/门店/内容" clearable style="width: 200px" @keyup.enter="loadList" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="loadList">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 操作区 + 表格 -->
    <el-card shadow="never">
      <div class="table-toolbar">
        <span class="table-total">共 {{ list.length }} 条投诉</span>
        <el-button type="primary" @click="openCreate">
          <el-icon><Plus /></el-icon>代客投诉
        </el-button>
      </div>
      <el-table :data="list" v-loading="loading" stripe>
        <el-table-column prop="complaintNo" label="投诉单号" width="150" />
        <el-table-column label="来源" width="100">
          <template #default="{ row }">
            <el-tag :type="row.source === '会员投诉' ? 'primary' : 'warning'" size="small">{{ row.source }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="会员" width="120">
          <template #default="{ row }">{{ row.memberName || '—' }}</template>
        </el-table-column>
        <el-table-column prop="merchantName" label="投诉商户" min-width="170" show-overflow-tooltip />
        <el-table-column label="投诉内容" min-width="200" show-overflow-tooltip>
          <template #default="{ row }">
            <span :title="row.content">{{ row.content }}</span>
            <el-tag v-if="(row.images || []).length" size="small" type="info" style="margin-left: 4px">图{{ (row.images || []).length }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="statusType(row.status)" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="催办" width="80">
          <template #default="{ row }">
            <el-badge v-if="row.remindCount > 0" :value="row.remindCount" type="warning">
              <span class="remind-count">催办</span>
            </el-badge>
            <span v-else class="remind-count">—</span>
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="提交时间" width="160" />
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button text type="primary" size="small" @click="openDetail(row)">详情</el-button>
            <el-button v-if="row.status !== '已完成'" text type="warning" size="small" @click="handleRemind(row)">提醒</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 详情抽屉 -->
    <el-drawer v-model="detailVisible" title="投诉单详情" size="460px">
      <template v-if="detail">
        <el-descriptions :column="1" border>
          <el-descriptions-item label="投诉单号">{{ detail.complaintNo }}</el-descriptions-item>
          <el-descriptions-item label="来源">{{ detail.source }}</el-descriptions-item>
          <el-descriptions-item label="会员">{{ detail.memberName || '—' }} {{ detail.memberPhone || '' }}</el-descriptions-item>
          <el-descriptions-item label="投诉商户">{{ detail.merchantName }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="statusType(detail.status)" size="small">{{ detail.status }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="催办次数">{{ detail.remindCount || 0 }} 次</el-descriptions-item>
          <el-descriptions-item label="提交时间">{{ detail.createdAt }}</el-descriptions-item>
        </el-descriptions>
        <div class="drawer-block">
          <div class="drawer-block-title">投诉内容</div>
          <div class="drawer-text">{{ detail.content || '（仅图片）' }}</div>
          <div class="drawer-images">
            <el-image v-for="(img, i) in detail.images || []" :key="i" :src="img" :preview-src-list="detail.images" fit="cover" class="drawer-img" />
          </div>
        </div>
        <div class="drawer-block">
          <div class="drawer-block-title">商户处理结果</div>
          <template v-if="detail.processContent || (detail.processImages || []).length">
            <div class="drawer-text">{{ detail.processContent }}</div>
            <div class="drawer-images">
              <el-image v-for="(img, i) in detail.processImages || []" :key="i" :src="img" :preview-src-list="detail.processImages" fit="cover" class="drawer-img" />
            </div>
            <div class="drawer-meta">处理时间：{{ detail.processTime }}</div>
          </template>
          <el-empty v-else description="商户尚未提交处理结果" :image-size="60" />
        </div>
        <div class="drawer-footer">
          <el-button v-if="detail.status !== '已完成'" type="warning" plain @click="handleRemind(detail)">提醒商户处理</el-button>
          <el-button v-if="detail.status === '已处理'" type="primary" @click="handleConfirm(detail, '后台确认')">确认完成</el-button>
        </div>
      </template>
    </el-drawer>

    <!-- 代客投诉弹窗 -->
    <el-dialog v-model="createVisible" title="代客投诉" width="480px">
      <el-form label-width="80px">
        <el-form-item label="投诉商户" required>
          <el-select v-model="createForm.merchantId" placeholder="选择商户门店" style="width: 100%">
            <el-option v-for="m in merchants" :key="m.id" :label="m.name" :value="m.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="投诉内容" required>
          <el-input v-model="createForm.content" type="textarea" :rows="4" placeholder="请填写投诉描述（巡检发现的问题等）" />
        </el-form-item>
        <el-form-item label="图片">
          <el-input v-model="createForm.image" placeholder="演示：粘贴图片地址（可留空）" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="createVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitting" @click="handleCreate">提交投诉</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'

// 演示商户（与商户助手登录账号 shopId 对齐：海底捞=1 / 星巴克=2）
const merchants = [
  { id: 1, name: '洋湖水街-海底捞火锅' },
  { id: 2, name: '洋湖水街-星巴克咖啡' },
]

interface ComplaintItem {
  id: number
  complaintNo: string
  source: string
  memberName?: string
  memberPhone?: string
  merchantId: number
  merchantName: string
  content: string
  images?: string[]
  status: string
  remindCount?: number
  processContent?: string
  processImages?: string[]
  processTime?: string
  confirmedBy?: string
  confirmTime?: string
  createdAt: string
}

const list = ref<ComplaintItem[]>([])
const loading = ref(false)
const filter = reactive({ status: '', source: '', keyword: '' })

const detail = ref<ComplaintItem | null>(null)
const detailVisible = ref(false)
const createVisible = ref(false)
const submitting = ref(false)
const createForm = reactive({ merchantId: null as number | null, content: '', image: '' })

function statusType(s: string) {
  if (s === '已提交') return 'info'
  if (s === '已处理') return 'warning'
  return 'success'
}

// 演示兜底：mock-server 未启动时使用本地缓存
const LS_KEY = 'complaint_data_v1'
function loadLocalFallback(): ComplaintItem[] {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY) || '[]')
  } catch { return [] }
}
function saveLocalFallback(data: ComplaintItem[]) {
  try { localStorage.setItem(LS_KEY, JSON.stringify(data)) } catch { /* ignore */ }
}

async function loadList() {
  loading.value = true
  try {
    const params = new URLSearchParams()
    if (filter.status) params.set('status', filter.status)
    if (filter.source) params.set('source', filter.source)
    if (filter.keyword) params.set('keyword', filter.keyword)
    const r = await fetch('/v1/complaint/list?' + params.toString())
    const j = await r.json()
    if (j.code === 200 && Array.isArray(j.data)) {
      list.value = j.data
      saveLocalFallback(j.data)
    } else {
      list.value = loadLocalFallback()
    }
  } catch {
    list.value = loadLocalFallback()
    if (!list.value.length) ElMessage.warning('mock-server 未启动，且无本地演示数据')
  } finally {
    loading.value = false
  }
}

function handleReset() {
  filter.status = ''
  filter.source = ''
  filter.keyword = ''
  loadList()
}

function openDetail(row: ComplaintItem) {
  detail.value = row
  detailVisible.value = true
}

async function handleRemind(row: ComplaintItem) {
  try {
    const r = await fetch('/v1/complaint/remind', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: row.id }),
    })
    const j = await r.json()
    if (j.code === 200) {
      ElMessage.success(j.message)
      // 本地兜底同步
      const local = loadLocalFallback()
      const hit = local.find((c) => c.id === row.id)
      if (hit) { hit.remindCount = (hit.remindCount || 0) + 1; saveLocalFallback(local) }
      detailVisible.value = false
      loadList()
    } else {
      ElMessage.warning(j.message)
    }
  } catch {
    ElMessage.warning('mock-server 未启动，无法提醒')
  }
}

async function handleConfirm(row: ComplaintItem, by: string) {
  try {
    const r = await fetch('/v1/complaint/confirm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: row.id, by }),
    })
    const j = await r.json()
    if (j.code === 200) {
      ElMessage.success(j.message)
      detailVisible.value = false
      loadList()
    } else {
      ElMessage.warning(j.message)
    }
  } catch {
    ElMessage.warning('mock-server 未启动，无法确认')
  }
}

function openCreate() {
  createForm.merchantId = null
  createForm.content = ''
  createForm.image = ''
  createVisible.value = true
}

async function handleCreate() {
  if (!createForm.merchantId) { ElMessage.warning('请选择投诉商户'); return }
  if (!createForm.content.trim()) { ElMessage.warning('请填写投诉内容'); return }
  submitting.value = true
  try {
    const merchant = merchants.find((m) => m.id === createForm.merchantId)!
    const images = createForm.image.trim() ? [createForm.image.trim()] : []
    const r = await fetch('/v1/complaint/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source: '运营提交',
        merchantId: merchant.id,
        merchantName: merchant.name,
        content: createForm.content.trim(),
        images,
      }),
    })
    const j = await r.json()
    if (j.code === 200) {
      ElMessage.success('投诉提交成功，商户端可见')
      createVisible.value = false
      loadList()
    } else {
      ElMessage.warning(j.message)
    }
  } catch {
    ElMessage.warning('mock-server 未启动，无法提交')
  } finally {
    submitting.value = false
  }
}

onMounted(loadList)
</script>

<style scoped lang="scss">
.filter-card {
  margin-bottom: 16px;

  :deep(.el-form-item) {
    margin-bottom: 0;
  }
}

.table-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;

  .table-total {
    font-size: 14px;
    color: #64748b;
  }
}

.remind-count {
  font-size: 12px;
  color: #64748b;
}

.drawer-block {
  margin-top: 16px;

  .drawer-block-title {
    font-size: 14px;
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 8px;
  }

  .drawer-text {
    font-size: 13px;
    line-height: 20px;
    color: #4b5563;
    background: #f8fafc;
    border-radius: 8px;
    padding: 10px 12px;
  }

  .drawer-images {
    display: flex;
    gap: 8px;
    margin-top: 10px;
    flex-wrap: wrap;

    .drawer-img {
      width: 88px;
      height: 88px;
      border-radius: 8px;
      cursor: pointer;
    }
  }

  .drawer-meta {
    font-size: 12px;
    color: #94a3b8;
    margin-top: 8px;
  }
}

.drawer-footer {
  margin-top: 20px;
  display: flex;
  gap: 10px;

  .el-button {
    flex: 1;
  }
}
</style>
