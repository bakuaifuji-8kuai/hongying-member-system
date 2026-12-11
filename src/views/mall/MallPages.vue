<template>
  <div class="page-container">
    <div class="table-container">
      <div class="action-bar">
        <el-button type="primary" @click="handleAdd">
          <el-icon><component :is="'Plus'" /></el-icon>新建页面
        </el-button>
      </div>

      <div class="filter-bar">
        <el-form :inline="true" class="filter-form">
          <el-form-item label="商业体">
            <el-select v-model="filterStore" placeholder="请选择" style="width: 180px">
              <el-option label="全部" value="" />
              <el-option label="洋湖水街旗舰店" value="洋湖水街旗舰店" />
              <el-option label="奥特莱斯" value="奥特莱斯" />
              <el-option label="天心阁古玩城" value="天心阁古玩城" />
              <el-option label="南郊生活广场" value="南郊生活广场" />
            </el-select>
          </el-form-item>
          <el-form-item label="状态">
            <el-select v-model="filterStatus" placeholder="全部" style="width: 120px">
              <el-option label="全部" value="" />
              <el-option label="装修中" value="装修中" />
              <el-option label="已发布" value="已发布" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch">搜索</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>

      <el-button style="margin-bottom: 12px" @click="handleCopyProgress">查看复制进度</el-button>

      <el-tabs v-model="activeTab" @tab-change="handleTabChange">
        <el-tab-pane label="商业体首页" name="home" />
        <el-tab-pane label="商业体子页面" name="sub" />
        <el-tab-pane label="固定Tab页面" name="fixed" />
      </el-tabs>

      <el-table :data="filteredData" border stripe style="width: 100%" row-key="id">
        <el-table-column prop="name" label="页面名称" min-width="200">
          <template #default="{ row }">
            <div class="name-cell">
              <span>{{ row.name }}</span>
              <el-tag v-if="row.isHome" type="danger" size="small" effect="dark" class="mini-home-tag">小程序首页</el-tag>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="type" label="页面类型" width="180" align="center">
          <template #default="{ row }">
            <el-tag size="small">{{ row.type }}</el-tag>
            <el-tag v-if="['mall','pointMall','member'].includes(row.pageType)"
              type="success" effect="dark" size="small" style="margin-left:4px">🟢 小程序使用中</el-tag>
            <el-tag v-else type="info" effect="plain" size="small" style="margin-left:4px">非小程序</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="position" label="小程序位置" width="220" align="center">
          <template #default="{ row }">
            <el-tag size="small" effect="plain">{{ row.position }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === '已发布' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="170" />
        <el-table-column prop="orientation" label="定向设置" width="110" align="center">
          <template #default="{ row }">
            <el-tag size="small" effect="plain" type="info">{{ row.orientation }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="220" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleEdit(row)">装修</el-button>
            <el-button type="warning" link size="small" @click="handleCopy(row)">复制</el-button>
            <el-button type="info" link size="small" @click="handlePromotionLink(row)">推广链接</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 新建/编辑 Dialog -->
    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑页面' : '新建页面'" width="540px">
      <el-form :model="form" label-width="110px">
        <el-form-item label="页面名称">
          <el-input v-model="form.name" placeholder="请输入页面名称" />
        </el-form-item>
        <el-form-item label="页面类型">
          <el-select v-model="form.type" placeholder="请选择页面类型" style="width: 100%">
            <el-option label="首页" value="首页" />
            <el-option label="专题页" value="专题页" />
            <el-option label="活动页" value="活动页" />
            <el-option label="会员页" value="会员页" />
          </el-select>
        </el-form-item>
        <el-form-item v-if="activeTab === 'fixed'" label="小程序位置">
          <el-select v-model="form.position" placeholder="请选择位置" style="width: 100%">
            <el-option label="小程序底部「我的」Tab" value="小程序底部「我的」Tab" />
            <el-option label="小程序底部「首页」Tab" value="小程序底部「首页」Tab" />
          </el-select>
        </el-form-item>
        <el-form-item v-else label="所属商业体">
          <el-select v-model="form.store" placeholder="请选择商业体" style="width: 100%">
            <el-option label="洋湖水街旗舰店" value="洋湖水街旗舰店" />
            <el-option label="奥特莱斯" value="奥特莱斯" />
            <el-option label="天心阁古玩城" value="天心阁古玩城" />
            <el-option label="南郊生活广场" value="南郊生活广场" />
          </el-select>
        </el-form-item>
        <el-form-item label="定向设置">
          <el-select v-model="form.orientation" placeholder="请选择定向" style="width: 100%">
            <el-option label="全部用户" value="全部用户" />
            <el-option label="新用户" value="新用户" />
            <el-option label="老用户" value="老用户" />
            <el-option label="指定会员等级" value="指定会员等级" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-radio-group v-model="form.status">
            <el-radio label="已发布">已发布</el-radio>
            <el-radio label="装修中">装修中</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>

    <!-- 推广链接 Dialog -->
    <el-dialog v-model="promotionVisible" :title="`推广链接 · ${currentPageName}`" width="460px">
      <div style="text-align: center;">
        <div v-if="qrLoading" style="padding: 40px 0; color: #909399;">
          <el-icon class="is-loading" :size="24"><Loading /></el-icon>
          <span style="margin-left: 8px;">生成二维码中...</span>
        </div>
        <template v-else>
          <!-- 真实二维码 -->
          <div style="display: inline-block; padding: 14px; border: 1px solid #ebeef5; border-radius: 8px; margin-bottom: 16px;">
            <canvas ref="qrCanvasRef" style="width: 220px; height: 220px; display: block;"></canvas>
          </div>

          <!-- 短链接 -->
          <div style="margin-bottom: 10px; text-align: left;">
            <div style="font-size: 12px; color: #909399; margin-bottom: 4px; text-align: center;">短链接</div>
            <div style="display: flex; gap: 8px;">
              <el-input v-model="qrShortUrl" readonly size="small" />
              <el-button size="small" :icon="DocumentCopy" @click="handleCopyShortLink">复制</el-button>
            </div>
          </div>

          <!-- 完整链接 -->
          <div style="text-align: left;">
            <div style="font-size: 12px; color: #909399; margin-bottom: 4px; text-align: center;">完整链接</div>
            <div style="font-size: 12px; color: #606266; background: #f5f7fa; border-radius: 4px; padding: 6px 8px; word-break: break-all;">
              {{ qrFullUrl }}
            </div>
          </div>
        </template>
      </div>
      <template #footer>
        <el-button @click="promotionVisible = false">关闭</el-button>
        <el-button type="info" :icon="Download" @click="downloadQrPng" :disabled="qrLoading">下载二维码</el-button>
        <el-button type="warning" :icon="Picture" @click="downloadPoster" :disabled="qrLoading">下载海报</el-button>
        <el-button type="primary" :icon="View" @click="handleOpenInNewTab">新标签打开</el-button>
        <el-button type="success" :icon="DocumentCopy" @click="handleCopyShortLink">复制短链</el-button>
      </template>
    </el-dialog>

    <!-- 复制进度 Dialog -->
    <el-dialog v-model="progressVisible" title="复制进度" width="500px">
      <el-table :data="copyProgressData" border style="width: 100%">
        <el-table-column prop="name" label="页面名称" />
        <el-table-column prop="progress" label="进度" width="120">
          <template #default="{ row }">
            <el-progress :percentage="row.progress" :stroke-width="8" />
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === '已完成' ? 'success' : 'warning'" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
      </el-table>
      <template #footer>
        <el-button @click="progressVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Link, DocumentCopy, View, Loading, Download, Picture } from '@element-plus/icons-vue'
import QRCode from 'qrcode'

const router = useRouter()

// mock-server 地址
const MOCK_SERVER_BASE = 'http://localhost:8080'

const activeTab = ref('home')
const filterStore = ref('')
const filterStatus = ref('')

interface MallPageItem {
  id: number
  name: string
  type: string
  store: string
  position: string
  status: string
  createTime: string
  orientation: string
  tab: string
  isHome: boolean
  pageType?: string
}

// 商业体首页 tab（对应线上截图）
const homePages: MallPageItem[] = [
  { id: 1, name: '洋湖水街·官方首页', type: '首页', store: '洋湖水街旗舰店', position: '小程序底部「首页」Tab', status: '已发布', createTime: '2026-08-01 09:00:00', orientation: '全部用户', tab: 'home', isHome: true, pageType: 'mall' },
  { id: 2, name: '【811】洋湖水街首页活动版', type: '首页', store: '洋湖水街旗舰店', position: '小程序底部「首页」Tab', status: '已发布', createTime: '2026-08-10 09:00:00', orientation: '全部用户', tab: 'home', isHome: true, pageType: 'mall' },
  { id: 4, name: '天心阁古玩城·官方首页', type: '首页', store: '天心阁古玩城', position: '小程序底部「首页」Tab', status: '已发布', createTime: '2026-08-01 09:30:00', orientation: '全部用户', tab: 'home', isHome: true, pageType: 'mall' },
  { id: 5, name: '洋湖水街·官方首页-副本', type: '首页', store: '洋湖水街旗舰店', position: '小程序底部「首页」Tab', status: '装修中', createTime: '2026-08-15 22:53:22', orientation: '全部用户', tab: 'home', isHome: true, pageType: 'mall' },
  { id: 6, name: '【819】洋湖水街七夕节首页', type: '首页', store: '洋湖水街旗舰店', position: '小程序底部「首页」Tab', status: '已发布', createTime: '2026-08-12 20:00:00', orientation: '全部用户', tab: 'home', isHome: true, pageType: 'mall' },
  { id: 7, name: '积分商城首页', type: '首页', store: '洋湖水街旗舰店', position: '小程序底部「积分商城」Tab', status: '已发布', createTime: '2026-09-01 10:00:00', orientation: '全部用户', tab: 'home', isHome: true, pageType: 'pointMall' },
]

// 商业体子页面 tab
const subPages: MallPageItem[] = [
  { id: 10, name: '餐饮美食专区', type: '专题页', store: '洋湖水街旗舰店', position: '小程序分类入口', status: '已发布', createTime: '2026-08-02 10:00:00', orientation: '全部用户', tab: 'sub', isHome: false },
  { id: 11, name: '数码电器专题', type: '专题页', store: '洋湖水街旗舰店', position: '小程序分类入口', status: '已发布', createTime: '2026-08-03 14:30:00', orientation: '全部用户', tab: 'sub', isHome: false },
  { id: 12, name: '服饰鞋包子页', type: '专题页', store: '奥特莱斯', position: '小程序分类入口', status: '装修中', createTime: '2026-08-05 11:20:00', orientation: '全部用户', tab: 'sub', isHome: false },
]

// 固定Tab页面（小程序底部导航的「我的」tab 的装修页）
const fixedPages: MallPageItem[] = [
  { id: 21, name: '个人中心页', type: '首页', store: '', position: '小程序底部「我的」Tab', status: '已发布', createTime: '2026-08-01 10:30:00', orientation: '全部用户', tab: 'fixed', isHome: false, pageType: 'member' },
]

const tableData = ref<MallPageItem[]>([...homePages, ...subPages, ...fixedPages])

const filteredData = computed(() => {
  return tableData.value.filter(i => {
    if (i.tab !== activeTab.value) return false
    if (filterStore.value && i.store !== filterStore.value) return false
    if (filterStatus.value && i.status !== filterStatus.value) return false
    return true
  })
})

const dialogVisible = ref(false)
const isEdit = ref(false)
const editId = ref<number | null>(null)
const form = reactive({
  name: '',
  type: '首页',
  store: '',
  position: '',
  orientation: '全部用户',
  status: '装修中',
})

const promotionVisible = ref(false)
const currentPageName = ref('')
const qrCanvasRef = ref<HTMLCanvasElement | null>(null)
const qrLoading = ref(false)
const qrShortUrl = ref('')
const qrFullUrl = ref('')

const progressVisible = ref(false)
const copyProgressData = ref([
  { name: '奥特莱斯·官方首页', progress: 100, status: '已完成' },
  { name: '南郊生活广场·官方首页', progress: 60, status: '进行中' },
  { name: '天心阁古玩城·活动版', progress: 30, status: '进行中' },
])

function handleTabChange() {}

function handleSearch() {}

function handleReset() {
  filterStore.value = ''
  filterStatus.value = ''
}

function handleAdd() {
  isEdit.value = false
  editId.value = null
  form.name = ''
  form.type = '首页'
  form.store = ''
  form.position = activeTab.value === 'fixed' ? '小程序底部「我的」Tab' : ''
  form.orientation = '全部用户'
  form.status = '装修中'
  dialogVisible.value = true
}

function handleEdit(row: MallPageItem) {
  router.push(`/mall/decoration?pageId=${row.id}&pageName=${encodeURIComponent(row.name)}`)
}

function handleSave() {
  if (!form.name) {
    ElMessage.warning('请填写页面名称')
    return
  }
  if (activeTab.value !== 'fixed' && !form.store) {
    ElMessage.warning('请选择所属商业体')
    return
  }
  if (activeTab.value === 'fixed' && !form.position) {
    ElMessage.warning('请选择小程序位置')
    return
  }
  if (isEdit.value && editId.value !== null) {
    const item = tableData.value.find(i => i.id === editId.value)
    if (item) {
      item.name = form.name
      item.type = form.type
      item.store = form.store
      item.position = form.position || item.position
      item.orientation = form.orientation
      item.status = form.status
    }
    ElMessage.success('保存成功')
  } else {
    const newId = Math.max(...tableData.value.map(i => i.id), 0) + 1
    tableData.value.push({
      id: newId,
      name: form.name,
      type: form.type,
      store: form.store,
      position: form.position || (activeTab.value === 'home' ? '小程序底部「首页」Tab' : ''),
      status: form.status,
      createTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
      orientation: form.orientation,
      tab: activeTab.value,
      isHome: activeTab.value === 'home',
    })
    ElMessage.success('新建成功')
  }
  dialogVisible.value = false
}

function handleCopy(row: MallPageItem) {
  const newId = Math.max(...tableData.value.map(i => i.id), 0) + 1
  const now = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-')
  tableData.value.push({ ...row, id: newId, name: `${row.name}-副本`, status: '装修中', createTime: now })
  ElMessage.success('复制成功')
}

async function handlePromotionLink(row: MallPageItem) {
  currentPageName.value = row.name
  // 完整链接 → 小程序端口 5175，用 hostname 避免端口重复
  qrFullUrl.value = `${window.location.protocol}//${window.location.hostname}:5175/#/page/${row.id}`
  qrLoading.value = true
  promotionVisible.value = true

  try {
    const resp = await fetch(`${MOCK_SERVER_BASE}/v1/tools/shorten`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ originalUrl: qrFullUrl.value, scene: `mall-page-${row.id}` }),
    })
    const json = await resp.json()
    qrShortUrl.value = json?.data?.shortUrl || qrFullUrl.value
  } catch (e) {
    console.warn('[MallPages] 短链生成失败，用完整链接', e)
    qrShortUrl.value = qrFullUrl.value
  }

  // 先关闭 Loading，让 canvas 元素挂载，再 nextTick 画二维码
  qrLoading.value = false
  await nextTick()
  if (qrCanvasRef.value) {
    await QRCode.toCanvas(qrCanvasRef.value, qrShortUrl.value, {
      width: 220,
      margin: 2,
      color: { dark: '#1E293B', light: '#FFFFFF' },
    })
  }
}

async function handleCopyShortLink() {
  try {
    await navigator.clipboard.writeText(qrShortUrl.value)
    ElMessage.success('短链已复制到剪贴板')
  } catch {
    ElMessage.error('复制失败，请手动复制')
  }
}

function handleOpenInNewTab() {
  window.open(qrFullUrl.value, '_blank')
}

/** 下载纯二维码 PNG（220x220 → 高清 600x600） */
function downloadQrPng() {
  if (!qrCanvasRef.value) return
  // 从当前 canvas 取数据，重新画到高清 canvas
  const src = qrCanvasRef.value
  const hd = document.createElement('canvas')
  hd.width = 600
  hd.height = 600
  const ctx = hd.getContext('2d')!
  ctx.fillStyle = '#FFFFFF'
  ctx.fillRect(0, 0, 600, 600)
  // 居中 + 边距
  ctx.drawImage(src, 30, 30, 540, 540)
  triggerDownload(hd.toDataURL('image/png'), `推广二维码_${currentPageName.value}.png`)
  ElMessage.success('二维码已下载')
}

/** 下载海报 PNG（600x800，含标题/二维码/短链/装饰） */
function downloadPoster() {
  if (!qrCanvasRef.value) return
  const W = 600
  const H = 800
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const ctx = c.getContext('2d')!

  // ① 渐变背景（slate-50 → white）
  const bg = ctx.createLinearGradient(0, 0, 0, H)
  bg.addColorStop(0, '#F8FAFC')
  bg.addColorStop(1, '#FFFFFF')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  // ② 顶部装饰色条（indigo→purple 渐变）
  const bar = ctx.createLinearGradient(0, 0, W, 0)
  bar.addColorStop(0, '#6366f1')
  bar.addColorStop(1, '#8b5cf6')
  ctx.fillStyle = bar
  ctx.fillRect(0, 0, W, 6)

  // ③ 标题
  ctx.fillStyle = '#1E293B'
  ctx.font = 'bold 28px "Microsoft YaHei", "PingFang SC", sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(currentPageName.value, W / 2, 90)

  // ④ 副标题
  ctx.fillStyle = '#64748B'
  ctx.font = '14px "Microsoft YaHei", sans-serif'
  ctx.fillText('扫码访问页面 · 分享给好友', W / 2, 120)

  // ⑤ 二维码白卡片
  const cardX = 110, cardY = 150, cardSize = 380
  ctx.fillStyle = '#FFFFFF'
  ctx.shadowColor = 'rgba(0,0,0,0.08)'
  ctx.shadowBlur = 20
  ctx.shadowOffsetY = 4
  roundRect(ctx, cardX, cardY, cardSize, cardSize, 16)
  ctx.fill()
  ctx.shadowColor = 'transparent'
  ctx.shadowBlur = 0
  ctx.shadowOffsetY = 0
  // 把弹窗里的二维码 canvas 画到卡片中央（边距 30px）
  const qr = qrCanvasRef.value
  ctx.drawImage(qr, cardX + 30, cardY + 30, cardSize - 60, cardSize - 60)

  // ⑥ 短链区域
  const linkY = cardY + cardSize + 50
  ctx.fillStyle = '#64748B'
  ctx.font = '13px "Microsoft YaHei", sans-serif'
  ctx.fillText('短链接', W / 2, linkY - 4)
  // 短链胶囊背景
  const linkText = qrShortUrl.value
  ctx.font = 'bold 15px Consolas, monospace'
  const tw = ctx.measureText(linkText).width
  ctx.fillStyle = '#EEF2FF'
  roundRect(ctx, W / 2 - tw / 2 - 20, linkY + 8, tw + 40, 36, 8)
  ctx.fill()
  // 短链文字
  ctx.fillStyle = '#4F46E5'
  ctx.fillText(linkText, W / 2, linkY + 32)

  // ⑦ 底部装饰线 + 品牌
  ctx.strokeStyle = '#E2E8F0'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(80, 730)
  ctx.lineTo(W - 80, 730)
  ctx.stroke()

  ctx.fillStyle = '#94A3B8'
  ctx.font = '12px "Microsoft YaHei", sans-serif'
  ctx.fillText('泓盈商管运营系统 · 推广海报', W / 2, 765)

  triggerDownload(c.toDataURL('image/png'), `推广海报_${currentPageName.value}.png`)
  ElMessage.success('海报已下载')
}

/** 工具：画圆角矩形路径 */
function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + r)
  ctx.lineTo(x + w, y + h - r)
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  ctx.lineTo(x + r, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - r)
  ctx.lineTo(x, y + r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.closePath()
}

/** 工具：触发下载 */
function triggerDownload(dataUrl: string, filename: string) {
  const a = document.createElement('a')
  a.href = dataUrl
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
}

function handleCopyProgress() {
  progressVisible.value = true
}
</script>

<style scoped lang="scss">
.filter-bar {
  margin-bottom: 12px;
  padding: 12px;
  background: #f5f7fa;
  border-radius: 4px;
}

.filter-form {
  display: flex;
  align-items: center;
}

.name-cell {
  display: flex;
  align-items: center;
  gap: 6px;

  .mini-home-tag {
    font-size: 11px;
    padding: 0 4px;
    height: 18px;
    line-height: 16px;
  }
}

.promotion-content {
  text-align: center;
}

.qrcode-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  padding: 20px;
  background: #f5f7fa;
  border-radius: 8px;

  span {
    font-size: 13px;
    color: #666;
  }
}

.link-desc {
  font-size: 13px;
  color: #909399;
}
</style>
