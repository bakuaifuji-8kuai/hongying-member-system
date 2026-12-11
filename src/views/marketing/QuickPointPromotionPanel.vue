<template>
  <div class="promotion-content">
    <div class="store-selector">
      <span class="label">门店</span>
      <el-select :model-value="store" style="width: 280px" @update:model-value="$emit('update:store', $event)">
        <el-option v-for="s in storeList" :key="s" :label="s" :value="s" />
      </el-select>
      <span class="label" style="margin-left: 24px">活动码</span>
      <el-input v-model="activityCode" style="width: 200px" placeholder="可选，自动生成或输入" clearable />
      <el-button type="primary" :icon="Refresh" size="small" style="margin-left: 12px" @click="regenerate">重新生成</el-button>
      <el-button :icon="Download" size="small" style="margin-left: 8px" @click="downloadPoster">下载海报</el-button>
    </div>

    <div class="poster-wrapper">
      <div class="poster-stage">
        <canvas ref="canvasRef" :width="640" :height="960" class="poster-canvas"></canvas>
        <div v-if="rendering" class="poster-loading">
          <el-icon :size="40" class="is-loading" color="#94a3b8"><Loading /></el-icon>
          <span>海报生成中…</span>
        </div>
      </div>
      <div class="poster-tips">
        <h4>海报说明</h4>
        <ul>
          <li><el-icon><Check /></el-icon>扫描海报上的二维码，顾客领取会员权益</li>
          <li><el-icon><Check /></el-icon>完成支付后自动获得积分，无需额外操作</li>
          <li><el-icon><Check /></el-icon>不同门店、不同活动码生成不同海报</li>
        </ul>
        <el-alert
          type="info"
          :closable="false"
          show-icon
          title="海报可直接用于门店打印、朋友圈传播、活动物料等场景"
          style="margin-top: 16px"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, nextTick } from 'vue'
import { ElMessage } from 'element-plus'
import { Refresh, Download, Loading, Check } from '@element-plus/icons-vue'
import QRCode from 'qrcode'

const props = defineProps<{
  posterType: 'integrated' | 'wechat' | 'alipay'
  store: string
  storeList: string[]
}>()

defineEmits<{
  (e: 'update:store', val: string): void
}>()

const canvasRef = ref<HTMLCanvasElement>()
const rendering = ref(false)
const activityCode = ref('')

// 生成活动码
function genCode() {
  const t = Date.now().toString(36).toUpperCase()
  const r = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `HW${t}${r}`
}

// 海报配色
const themes: Record<string, { name: string; primary: string; secondary: string; accent: string; logo: string }> = {
  integrated: {
    name: '快速积分',
    primary: '#6366f1',
    secondary: '#8b5cf6',
    accent: '#f59e0b',
    logo: '泓盈会员',
  },
  wechat: {
    name: '微信快速积分',
    primary: '#07c160',
    secondary: '#10b981',
    accent: '#ffffff',
    logo: '泓盈会员',
  },
  alipay: {
    name: '支付宝快速积分',
    primary: '#1677ff',
    secondary: '#0ea5e9',
    accent: '#ffffff',
    logo: '泓盈会员',
  },
}

function truncate(str: string, maxLen: number) {
  return str.length > maxLen ? str.slice(0, maxLen) + '…' : str
}

// 核心绘制
async function drawPoster() {
  if (!canvasRef.value) return
  rendering.value = true
  try {
    await nextTick()
    const canvas = canvasRef.value
    const ctx = canvas.getContext('2d')!
    const W = canvas.width   // 640
    const H = canvas.height  // 960
    const theme = themes[props.posterType]

    // 1. 背景渐变
    const grad = ctx.createLinearGradient(0, 0, W, H)
    grad.addColorStop(0, theme.primary)
    grad.addColorStop(1, theme.secondary)
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, W, H)

    // 2. 装饰圆（右上角）
    ctx.globalAlpha = 0.15
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.arc(W - 80, 100, 200, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(W - 200, 250, 120, 0, Math.PI * 2)
    ctx.fill()
    ctx.globalAlpha = 1

    // 3. 顶部 logo + 标题
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 32px "PingFang SC", "Microsoft YaHei", sans-serif'
    ctx.textAlign = 'left'
    ctx.textBaseline = 'top'
    ctx.fillText(theme.logo, 48, 48)

    // 副标题 slogan
    ctx.globalAlpha = 0.85
    ctx.font = '16px "PingFang SC", sans-serif'
    ctx.fillText('— 智慧商业 · 积分未来 —', 48, 88)
    ctx.globalAlpha = 1

    // 4. 主标题大字
    ctx.font = 'bold 64px "PingFang SC", "Microsoft YaHei", sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#ffffff'
    ctx.fillText(theme.name, W / 2, 200)

    // 副标题文案
    ctx.globalAlpha = 0.9
    ctx.font = '26px "PingFang SC", sans-serif'
    ctx.fillText('扫码即得积分 · 消费自动到账', W / 2, 260)
    ctx.globalAlpha = 1

    // 5. 白色主卡片区域
    const cardX = 48, cardY = 320, cardW = W - 96, cardH = 500
    ctx.fillStyle = '#ffffff'
    roundRect(ctx, cardX, cardY, cardW, cardH, 24)
    ctx.fill()

    // 卡片顶部色条
    const barGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY)
    barGrad.addColorStop(0, theme.primary)
    barGrad.addColorStop(1, theme.secondary)
    ctx.fillStyle = barGrad
    roundRect(ctx, cardX + 24, cardY + 24, cardW - 48, 6, 3)
    ctx.fill()

    // 6. 门店信息
    ctx.textAlign = 'left'
    ctx.textBaseline = 'top'
    ctx.fillStyle = '#64748b'
    ctx.font = '16px "PingFang SC", sans-serif'
    ctx.fillText('门店名称', cardX + 40, cardY + 56)

    ctx.fillStyle = '#1e293b'
    ctx.font = 'bold 24px "PingFang SC", sans-serif'
    ctx.fillText(truncate(props.store, 18), cardX + 40, cardY + 82)

    // 分隔线
    ctx.strokeStyle = '#e2e8f0'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(cardX + 40, cardY + 140)
    ctx.lineTo(cardX + cardW - 40, cardY + 140)
    ctx.stroke()

    // 7. 活动码
    ctx.fillStyle = '#64748b'
    ctx.font = '14px "PingFang SC", sans-serif'
    ctx.fillText('活动码', cardX + 40, cardY + 158)
    ctx.fillStyle = theme.primary
    ctx.font = 'bold 20px monospace'
    ctx.fillText(activityCode.value, cardX + 40, cardY + 182)

    // 8. 二维码区域
    const qrSize = 260
    const qrX = (W - qrSize) / 2
    const qrY = cardY + 220

    // 白色背景圆角正方形
    ctx.fillStyle = '#f8fafc'
    roundRect(ctx, qrX - 16, qrY - 16, qrSize + 32, qrSize + 32, 16)
    ctx.fill()

    // 边框
    ctx.strokeStyle = '#e2e8f0'
    ctx.lineWidth = 2
    roundRect(ctx, qrX - 16, qrY - 16, qrSize + 32, qrSize + 32, 16)
    ctx.stroke()

    // 生成二维码
    const qrUrl = await QRCode.toDataURL(
      `https://quickpoint.hw.com/${props.posterType}?code=${activityCode.value}&store=${encodeURIComponent(props.store)}`,
      {
        width: qrSize,
        margin: 0,
        errorCorrectionLevel: 'M',
        color: { dark: '#1e293b', light: '#ffffff' },
      }
    )

    // 二维码图片
    await new Promise<void>((resolve) => {
      const img = new Image()
      img.onload = () => {
        ctx.drawImage(img, qrX, qrY, qrSize, qrSize)
        resolve()
      }
      img.src = qrUrl
    })

    // 9. 底部操作提示
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#64748b'
    ctx.font = '16px "PingFang SC", sans-serif'
    ctx.fillText('使用微信 / 支付宝扫一扫', W / 2, cardY + cardH - 70)

    ctx.fillStyle = theme.primary
    ctx.font = 'bold 22px "PingFang SC", sans-serif'
    ctx.fillText('领取会员权益 · 消费自动积分', W / 2, cardY + cardH - 36)

    // 10. 底部平台标识
    ctx.textAlign = 'left'
    ctx.fillStyle = '#ffffff'
    ctx.globalAlpha = 0.8
    ctx.font = '14px "PingFang SC", sans-serif'

    if (props.posterType === 'wechat') {
      ctx.fillText('● 微信支付 · 扫码即积分', 48, H - 48)
    } else if (props.posterType === 'alipay') {
      ctx.fillText('● 支付宝 · 扫码即积分', 48, H - 48)
    } else {
      ctx.fillText('● 微信 / 支付宝 均支持扫码积分', 48, H - 48)
    }

    ctx.textAlign = 'right'
    ctx.fillText('© 泓盈商管运营系统', W - 48, H - 48)
    ctx.globalAlpha = 1
  } catch (e: any) {
    console.error('drawPoster error:', e)
    ElMessage.error('海报绘制失败：' + (e?.message || '未知错误'))
  } finally {
    rendering.value = false
  }
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function regenerate() {
  activityCode.value = genCode()
  drawPoster()
}

function downloadPoster() {
  if (!canvasRef.value) return
  const a = document.createElement('a')
  a.href = canvasRef.value.toDataURL('image/png')
  a.download = `quickpoint_${props.posterType}_${activityCode.value}.png`
  a.click()
  ElMessage.success('海报下载已触发')
}

onMounted(() => {
  if (!activityCode.value) activityCode.value = genCode()
  drawPoster()
})

watch(() => [props.posterType, props.store, activityCode.value], () => {
  drawPoster()
})
</script>

<style scoped lang="scss">
.promotion-content {
  padding: 24px 0;
}

.store-selector {
  display: flex;
  align-items: center;
  margin-bottom: 28px;

  .label {
    margin-right: 8px;
    font-size: 14px;
    color: #64748b;
    font-weight: 500;
  }
}

.poster-wrapper {
  display: flex;
  gap: 32px;
  align-items: flex-start;
}

.poster-stage {
  position: relative;
  flex-shrink: 0;
  width: 320px;

  .poster-canvas {
    width: 320px;
    height: 480px;
    border-radius: 12px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.06);
    display: block;
    background: #fff;
  }

  .poster-loading {
    position: absolute;
    inset: 0;
    background: rgba(255, 255, 255, 0.85);
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    color: #64748b;
    font-size: 14px;
  }
}

.poster-tips {
  flex: 1;
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 24px;

  h4 {
    margin: 0 0 16px;
    font-size: 16px;
    font-weight: 600;
    color: #1e293b;
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;

    li {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 0;
      color: #475569;
      font-size: 14px;

      .el-icon {
        color: #22c55e;
      }
    }
  }
}
</style>
