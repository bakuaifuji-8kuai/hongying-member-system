<template>
  <div class="page-container">
    <div class="table-container">
      <h3 class="page-title">实验室</h3>
      <p class="lab-desc">这里展示的是实验性功能，欢迎体验并提供反馈。</p>
      <el-row :gutter="20">
        <el-col :span="8" v-for="item in labList" :key="item.key">
          <el-card shadow="hover" class="lab-card" :body-style="{ padding: '20px' }">
            <div class="lab-header">
              <el-icon :size="32" :color="item.color">
                <component :is="item.icon" />
              </el-icon>
              <span class="lab-name">{{ item.name }}</span>
              <el-tag size="small" type="warning" effect="plain" style="margin-left: auto">实验中</el-tag>
            </div>
            <div class="lab-desc-text">{{ item.desc }}</div>
            <div class="lab-action">
              <el-button type="primary" @click="handleExperience(item)">
                去体验
                <el-icon class="el-icon--right"><component :is="'ArrowRight'" /></el-icon>
              </el-button>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>

    <!-- 实验功能详情弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="currentLab?.name"
      width="640px"
      destroy-on-close
    >
      <template v-if="currentLab">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="功能名称">{{ currentLab.name }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag size="small" type="warning">实验中</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="功能说明" :span="2">{{ currentLab.desc }}</el-descriptions-item>
        </el-descriptions>

        <div class="experience-area">
          <h4>体验区</h4>
          <!-- AI智能助手:问答输入 -->
          <template v-if="currentLab.key === 'ai-assistant'">
            <div class="chat-box">
              <div v-for="(msg, i) in chatMessages" :key="i" class="chat-msg" :class="msg.role">
                <el-icon v-if="msg.role === 'assistant'"><ChatDotRound /></el-icon>
                <span>{{ msg.content }}</span>
              </div>
            </div>
            <div class="chat-input">
              <el-input v-model="chatInput" placeholder="请输入您的问题，如：如何提升会员复购率？" @keyup.enter="sendChat" />
              <el-button type="primary" @click="sendChat">发送</el-button>
            </div>
          </template>

          <!-- 数据分析:指标选择 + 结论 -->
          <template v-else-if="currentLab.key === 'data-analysis'">
            <el-form label-width="90px">
              <el-form-item label="分析维度">
                <el-select v-model="analysisDim" style="width: 100%">
                  <el-option label="会员活跃度分析" value="active" />
                  <el-option label="商品销售归因" value="goods" />
                  <el-option label="异常交易检测" value="anomaly" />
                </el-select>
              </el-form-item>
              <el-form-item label="时间范围">
                <el-select v-model="analysisRange" style="width: 100%">
                  <el-option label="近7天" value="7d" />
                  <el-option label="近30天" value="30d" />
                  <el-option label="近90天" value="90d" />
                </el-select>
              </el-form-item>
            </el-form>
            <el-button type="primary" @click="runAnalysis">开始分析</el-button>
            <div v-if="analysisResult" class="analysis-result">
              <el-alert :title="analysisResult" type="success" :closable="false" show-icon />
            </div>
          </template>

          <!-- 营销自动化:流程预览 -->
          <template v-else-if="currentLab.key === 'marketing-auto'">
            <div class="flow-preview">
              <div class="flow-node">触发:会员注册</div>
              <div class="flow-arrow">↓</div>
              <div class="flow-node">条件:消费金额>500</div>
              <div class="flow-arrow">↓</div>
              <div class="flow-node">动作:发送优惠券 + 推送消息</div>
              <div class="flow-arrow">↓</div>
              <div class="flow-node">等待:3天</div>
              <div class="flow-arrow">↓</div>
              <div class="flow-node">检查:是否消费</div>
            </div>
            <el-button type="primary" style="margin-top: 12px" @click="ElMessage.success('流程已启用')">启用此流程</el-button>
          </template>

          <!-- 会员画像:标签展示 -->
          <template v-else-if="currentLab.key === 'member-portrait'">
            <div class="portrait-tags">
              <el-tag v-for="tag in portraitTags" :key="tag" class="portrait-tag" effect="plain">{{ tag }}</el-tag>
            </div>
            <div class="portrait-metrics">
              <div class="metric-item">
                <div class="metric-value">1280</div>
                <div class="metric-label">积分余额</div>
              </div>
              <div class="metric-item">
                <div class="metric-value">黄金</div>
                <div class="metric-label">会员等级</div>
              </div>
              <div class="metric-item">
                <div class="metric-value">86%</div>
                <div class="metric-label">活跃指数</div>
              </div>
            </div>
          </template>

          <!-- 智能推荐:推荐列表 -->
          <template v-else-if="currentLab.key === 'smart-recommend'">
            <p style="color: #909399; font-size: 13px">基于您的会员画像，为您推荐以下商品:</p>
            <div class="recommend-list">
              <div v-for="(g, i) in recommendGoods" :key="i" class="recommend-item">
                <div class="recommend-img">{{ i + 1 }}</div>
                <div class="recommend-info">
                  <div class="recommend-name">{{ g.name }}</div>
                  <div class="recommend-price">¥{{ g.price }}</div>
                </div>
                <el-button size="small" type="primary" plain>查看</el-button>
              </div>
            </div>
          </template>

          <!-- 新功能预告 -->
          <template v-else-if="currentLab.key === 'coming-soon'">
            <el-empty description="更多功能正在研发中，敬请期待" />
            <div style="text-align: center">
              <el-button type="primary" plain @click="ElMessage.success('已记录您的需求')">提交需求</el-button>
            </div>
          </template>
        </div>
      </template>
      <template #footer>
        <el-button @click="dialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { ChatDotRound } from '@element-plus/icons-vue'

interface LabItem {
  key: string
  name: string
  desc: string
  icon: string
  color: string
}

const labList = reactive<LabItem[]>([
  {
    key: 'ai-assistant',
    name: 'AI智能助手',
    desc: '基于大模型的智能客服与运营助手，支持智能问答、话术推荐、自动工单生成等功能。',
    icon: 'ChatDotRound',
    color: '#409EFF',
  },
  {
    key: 'data-analysis',
    name: '数据分析',
    desc: '深度挖掘会员与交易数据，提供智能归因、趋势预测、异常检测等高级分析能力。',
    icon: 'TrendCharts',
    color: '#67C23A',
  },
  {
    key: 'marketing-auto',
    name: '营销自动化',
    desc: '通过可视化流程编排，实现会员生命周期自动化触达与个性化营销策略执行。',
    icon: 'Promotion',
    color: '#E6A23C',
  },
  {
    key: 'member-portrait',
    name: '会员画像',
    desc: '整合多源数据构建360度会员画像，支持标签体系、偏好洞察与分层运营。',
    icon: 'UserFilled',
    color: '#F56C6C',
  },
  {
    key: 'smart-recommend',
    name: '智能推荐',
    desc: '基于协同过滤与深度学习的商品/内容推荐引擎，提升转化与用户体验。',
    icon: 'MagicStick',
    color: '#9254DE',
  },
  {
    key: 'coming-soon',
    name: '新功能预告',
    desc: '更多精彩功能正在研发中，敬请期待。您也可以提交需求，帮助我们打磨产品。',
    icon: 'Bell',
    color: '#909399',
  },
])

const dialogVisible = ref(false)
const currentLab = ref<LabItem | null>(null)

function handleExperience(item: LabItem) {
  currentLab.value = item
  dialogVisible.value = true
  // 重置各体验区状态
  chatMessages.value = [{ role: 'assistant', content: '您好！我是AI智能助手，有什么可以帮您？' }]
  chatInput.value = ''
  analysisResult.value = ''
}

// AI助手
interface ChatMsg { role: 'user' | 'assistant'; content: string }
const chatMessages = ref<ChatMsg[]>([{ role: 'assistant', content: '您好！我是AI智能助手，有什么可以帮您？' }])
const chatInput = ref('')
function sendChat() {
  if (!chatInput.value.trim()) return
  chatMessages.value.push({ role: 'user', content: chatInput.value })
  const userText = chatInput.value
  chatInput.value = ''
  setTimeout(() => {
    let reply = '感谢您的提问，这是一个实验性功能演示。'
    if (userText.includes('复购')) reply = '提升会员复购率的建议:1)建立会员等级体系 2)设置积分奖励 3)推送个性化优惠券 4)优化商品推荐 5)开展会员专属活动。'
    else if (userText.includes('积分')) reply = '积分运营建议:合理设置积分获取规则(消费1元=1积分),提供丰富兑换渠道,定期开展多倍积分活动提升参与度。'
    else if (userText.includes('营销')) reply = '营销策略建议:结合会员生命周期(新客/活跃/沉睡/流失)设计差异化触达方案,提升整体ROI。'
    chatMessages.value.push({ role: 'assistant', content: reply })
  }, 500)
}

// 数据分析
const analysisDim = ref('active')
const analysisRange = ref('7d')
const analysisResult = ref('')
function runAnalysis() {
  const map: Record<string, string> = {
    active: '近7天会员活跃度分析:日均活跃用户3280人,环比上升12.5%。高价值会员活跃度最高,建议加强VIP专属运营。',
    goods: '近7天商品销售归因分析:TOP3热销品均参与限时折扣活动,活动对销量提升贡献率约45%,建议持续优化活动节奏。',
    anomaly: '近7天异常交易检测:发现5笔疑似刷单交易(同一设备短时间多笔订单),已标记待人工审核。',
  }
  analysisResult.value = map[analysisDim.value] || '分析完成'
}

// 会员画像
const portraitTags = ['高价值', '高频消费', '偏好美妆', '价格敏感', '夜间活跃', '优惠券驱动', '社交达人', '复购意向高']

// 智能推荐
const recommendGoods = reactive([
  { name: '保湿精华套装', price: 299 },
  { name: '口红礼盒', price: 159 },
  { name: '防晒霜SPF50+', price: 89 },
  { name: '护肤面膜10片装', price: 128 },
])
</script>

<style scoped lang="scss">
.lab-desc {
  color: #606266;
  margin-bottom: 20px;
}
.lab-card {
  margin-bottom: 20px;
}
.lab-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}
.lab-name {
  font-size: 16px;
  font-weight: 600;
}
.lab-desc-text {
  font-size: 13px;
  color: #606266;
  line-height: 1.6;
  min-height: 64px;
  margin-bottom: 16px;
}
.lab-action {
  display: flex;
  justify-content: flex-end;
}

.experience-area {
  margin-top: 16px;
  padding: 16px;
  background: #f5f7fa;
  border-radius: 8px;

  h4 {
    margin: 0 0 12px;
    font-size: 14px;
    color: #303133;
  }
}

/* AI助手 */
.chat-box {
  max-height: 240px;
  overflow-y: auto;
  background: #fff;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 8px;
}
.chat-msg {
  display: flex;
  gap: 6px;
  margin-bottom: 8px;
  font-size: 13px;
  align-items: flex-start;

  &.user {
    flex-direction: row-reverse;
    span {
      background: #409eff;
      color: #fff;
      border-radius: 12px 12px 2px 12px;
    }
  }
  &.assistant {
    span {
      background: #f0f0f0;
      color: #333;
      border-radius: 12px 12px 12px 2px;
    }
  }
  span {
    display: inline-block;
    max-width: 80%;
    padding: 8px 12px;
    line-height: 1.5;
  }
}
.chat-input {
  display: flex;
  gap: 8px;
}

/* 数据分析 */
.analysis-result {
  margin-top: 12px;
}

/* 营销自动化 */
.flow-preview {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px;
}
.flow-node {
  padding: 8px 20px;
  background: #fff;
  border: 1px solid #409eff;
  border-radius: 6px;
  color: #409eff;
  font-size: 13px;
}
.flow-arrow {
  color: #c0c4cc;
  font-size: 18px;
  margin: 4px 0;
}

/* 会员画像 */
.portrait-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}
.portrait-tag {
  font-size: 13px;
}
.portrait-metrics {
  display: flex;
  justify-content: space-around;
  background: #fff;
  padding: 16px;
  border-radius: 8px;
}
.metric-item {
  text-align: center;
}
.metric-value {
  font-size: 22px;
  font-weight: 700;
  color: #409eff;
}
.metric-label {
  font-size: 12px;
  color: #909399;
  margin-top: 4px;
}

/* 智能推荐 */
.recommend-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.recommend-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  background: #fff;
  border-radius: 6px;
}
.recommend-img {
  width: 40px;
  height: 40px;
  background: #f0f9ff;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  color: #409eff;
}
.recommend-info {
  flex: 1;
}
.recommend-name {
  font-size: 13px;
  color: #333;
}
.recommend-price {
  font-size: 13px;
  color: #ff4d4f;
  font-weight: 600;
}
</style>
