<template>
  <div class="page-container">
    <div class="filter-bar">
      <div class="action-bar">
        <el-button type="primary" @click="handleEditCard">
          <el-icon><Edit /></el-icon>编辑会员卡
        </el-button>
        <el-button type="warning" @click="handleAddLevel">
          <el-icon><Plus /></el-icon>新增等级
        </el-button>
        <el-button type="success" @click="handleRecruit">
          <el-icon><User /></el-icon>会员招募
        </el-button>
        <el-button type="warning" @click="giftDialogVisible = true">
          <el-icon><Present /></el-icon>新客礼包配置
        </el-button>
        <el-divider direction="vertical" />
        <el-button type="danger" plain @click="recalcAllGrowth" :loading="recalcLoading">
          <el-icon><Refresh /></el-icon>重算全部会员成长值
        </el-button>
      </div>
    </div>

    <div class="table-container">
      <el-table :data="tableData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column label="等级名称" width="150">
          <template #default="{ row }">
            <span style="display: inline-flex; align-items: center; gap: 8px;">
              <span
                class="level-dot"
                :style="{ background: row.themeColor || '#94a3b8' }"
              />
              <span style="font-weight: 600;">{{ row.levelName }}</span>
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="levelCode" label="等级编码" width="120" align="center" />
        <el-table-column label="升级模式" width="110" align="center">
          <template #default="{ row }">
            <el-tag :type="row.upgradeMode === 'growth' ? 'warning' : 'primary'" size="small">
              {{ row.upgradeMode === 'growth' ? '成长值升级' : '条件升级' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="升级条件" min-width="180">
          <template #default="{ row }">{{ getUpgradeDesc(row) }}</template>
        </el-table-column>
        <el-table-column label="会员权益" min-width="220">
          <template #default="{ row }">
            <div v-if="getBenefitItems(row).length > 0" class="benefit-tags">
              <el-tag
                v-for="b in getBenefitItems(row).slice(0, 5)"
                :key="b.code"
                size="small"
                :color="benefitTagHex(b.type)"
                effect="light"
                style="margin-right: 4px; margin-bottom: 4px;"
              >
                {{ b.name }}
              </el-tag>
              <el-tag
                v-if="getBenefitItems(row).length > 5"
                size="small"
                type="info"
                effect="plain"
                style="margin-bottom: 4px;"
              >
                +{{ getBenefitItems(row).length - 5 }}
              </el-tag>
            </div>
            <span v-else class="text-muted">未配置</span>
          </template>
        </el-table-column>
        <el-table-column label="升级礼包" min-width="200">
          <template #default="{ row }">
            <template v-if="row.giftItems?.length">
              <el-tag
                v-for="(g, i) in row.giftItems"
                :key="i"
                size="small"
                effect="light"
                style="margin-right: 6px; margin-bottom: 2px;"
              >
                {{ resolveBenefitName(g.benefitCode) }} × {{ g.count }}
              </el-tag>
            </template>
            <span v-else class="text-muted">无</span>
          </template>
        </el-table-column>
        <el-table-column prop="sort" label="排序" width="80" align="center" />
        <el-table-column label="操作" width="200" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleEditLevel(row)">编辑</el-button>
            <el-button type="danger" link size="small" @click="recalcSingleLevel(row)">重算成长值</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-drawer v-model="cardDrawerVisible" title="编辑会员卡" size="480px">
      <el-form :model="cardForm" label-width="100px">
        <el-form-item label="卡面名称">
          <el-input v-model="cardForm.cardName" placeholder="请输入卡面名称" />
        </el-form-item>
        <el-form-item label="卡面颜色">
          <el-color-picker v-model="cardForm.cardColor" />
          <span style="margin-left: 12px; color: #909399">{{ cardForm.cardColor }}</span>
        </el-form-item>
        <el-form-item label="卡面图片">
          <el-upload action="#" :auto-upload="false" :limit="1" list-type="picture-card">
            <el-icon><Plus /></el-icon>
          </el-upload>
        </el-form-item>
        <el-form-item label="卡面描述">
          <el-input v-model="cardForm.cardDesc" type="textarea" :rows="3" placeholder="请输入卡面描述" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="cardDrawerVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveCard">保存</el-button>
      </template>
    </el-drawer>

    <el-dialog
      v-model="levelVisible"
      :title="isEditLevel ? '编辑会员等级' : '新增会员等级'"
      width="720px"
    >
      <el-form :model="levelForm" label-width="110px">
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="* 等级名称" required>
              <el-input v-model="levelForm.levelName" placeholder="请输入等级名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="等级编码">
              <el-input v-model="levelForm.levelCode" placeholder="自动生成" disabled />
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item label="主题色">
          <div class="theme-color-picker">
            <el-tooltip
              v-for="tc in LEVEL_THEME_COLOR_OPTIONS"
              :key="tc.hex"
              :content="tc.label"
              placement="top"
            >
              <span
                class="theme-dot"
                :class="{ active: levelForm.themeColor === tc.hex }"
                :style="{ background: tc.hex }"
                @click="levelForm.themeColor = tc.hex"
              >
                <el-icon v-if="levelForm.themeColor === tc.hex"><Check /></el-icon>
              </span>
            </el-tooltip>
          </div>
        </el-form-item>

        <el-form-item label="等级描述">
          <el-input
            v-model="levelForm.description"
            type="textarea"
            :rows="2"
            placeholder="请输入等级描述，如：金卡会员专属特权等级"
          />
        </el-form-item>

        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="* 升级模式" required>
              <el-radio-group v-model="levelForm.upgradeMode">
                <el-radio value="condition">条件升级</el-radio>
                <el-radio value="growth">成长值升级</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item v-if="levelForm.upgradeMode === 'growth'" label="* 成长值阈值" required>
              <el-input-number v-model="levelForm.growthThreshold" :min="0" :max="99999999" style="width: 100%" />
            </el-form-item>
            <el-form-item v-else label="* 升级条件" required>
              <el-input v-model="levelForm.upgradeCondition" placeholder="如：消费满2000元" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="保级条件">
              <el-input v-model="levelForm.keepCondition" placeholder="如：年内消费满4000元" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="排序">
              <el-input-number v-model="levelForm.sort" :min="1" :max="100" style="width: 100%" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item label="会员权益">
          <el-select
            v-model="levelForm.benefitIds"
            multiple
            collapse-tags
            collapse-tags-tooltip
            placeholder="请选择会员权益"
            style="width: 100%"
          >
            <el-option
              v-for="b in allBenefits"
              :key="b.code"
              :value="b.code"
              :label="`[${b.type}] ${b.name} (${b.value})`"
            >
              <span class="benefit-option">
                <el-tag :color="benefitTagHex(b.type)" effect="light" size="small">
                  {{ b.type }}
                </el-tag>
                <span style="margin-left: 8px; font-weight: 500;">{{ b.name }}</span>
                <span style="margin-left: 8px; color: #909399; font-size: 12px;">{{ b.value }}</span>
              </span>
            </el-option>
          </el-select>
        </el-form-item>

        <el-form-item label="升级礼包">
          <div class="gift-sub-form">
            <div
              v-for="(gift, idx) in levelForm.giftItems"
              :key="idx"
              class="gift-sub-row"
            >
              <el-select
                v-model="gift.benefitCode"
                placeholder="选择权益项"
                filterable
                style="flex: 1;"
                @change="onGiftBenefitChange(gift)"
              >
                <el-option
                  v-for="b in allBenefits"
                  :key="b.code"
                  :label="`${b.name} (${b.type})`"
                  :value="b.code"
                />
              </el-select>
              <el-input-number
                v-model="gift.count"
                :min="1"
                :max="99"
                size="default"
                style="width: 100px; margin: 0 8px;"
              />
              <el-button
                type="danger"
                link
                size="small"
                :icon="Delete"
                @click="levelForm.giftItems.splice(idx, 1)"
              >删除</el-button>
            </div>
            <el-button type="primary" plain link :icon="Plus" @click="levelForm.giftItems.push({ benefitCode: '', count: 1 })">
              + 添加礼包项
            </el-button>
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="levelVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveLevel">保存</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="recruitVisible" title="会员招募配置" width="680px">
      <el-form :model="recruitForm" label-width="140px">
        <el-form-item label="招募活动名称">
          <el-input v-model="recruitForm.name" placeholder="请输入活动名称" maxlength="50" show-word-limit />
        </el-form-item>
        <el-form-item label="招募渠道">
          <el-select v-model="recruitForm.channel" placeholder="请选择渠道" multiple collapse-tags>
            <el-option label="小程序" value="小程序" />
            <el-option label="公众号" value="公众号" />
            <el-option label="门店导购" value="门店导购" />
            <el-option label="线下活动" value="线下活动" />
          </el-select>
        </el-form-item>
        <el-form-item label="招募奖励">
          <el-input v-model="recruitForm.reward" placeholder="请输入招募奖励" />
        </el-form-item>
        <el-form-item label="活动时间">
          <el-date-picker v-model="recruitForm.dateRange" type="daterange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" value-format="YYYY-MM-DD" style="width: 100%" />
        </el-form-item>
        <el-form-item label="活动说明">
          <el-input v-model="recruitForm.desc" type="textarea" :rows="3" placeholder="请输入活动说明" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="recruitVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveRecruit">保存</el-button>
      </template>
    </el-dialog>

    <!-- 新客礼包配置弹窗（小程序 NewMemberGift 页实时读取同 key） -->
    <el-dialog v-model="giftDialogVisible" title="🎁 新客礼包配置" width="640px" :close-on-click-modal="false">
      <el-form :model="giftConfig" label-width="130px">
        <el-form-item label="礼包开关">
          <el-switch v-model="giftConfig.enabled" active-text="开启" inactive-text="关闭" />
        </el-form-item>
        <el-form-item label="礼包标题">
          <el-input v-model="giftConfig.title" placeholder="如：新会员专属大礼包" style="width: 280px" />
        </el-form-item>
        <el-form-item label="赠送积分">
          <el-input-number v-model="giftConfig.points" :min="0" :step="100" style="width: 160px" />
          <span class="gift-unit">积分</span>
        </el-form-item>
        <el-form-item label="赠送优惠券">
          <el-checkbox-group v-model="giftConfig.coupons">
            <el-checkbox value="5元无门槛券">5元无门槛券</el-checkbox>
            <el-checkbox value="满100减20券">满100减20券</el-checkbox>
            <el-checkbox value="停车2小时券">停车2小时券</el-checkbox>
            <el-checkbox value="满200减50券">满200减50券</el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        <el-form-item label="券有效期">
          <el-select v-model="giftConfig.validDays" style="width: 160px">
            <el-option label="7 天" :value="7" />
            <el-option label="15 天" :value="15" />
            <el-option label="30 天" :value="30" />
          </el-select>
        </el-form-item>
        <el-form-item label="礼包说明">
          <el-input v-model="giftConfig.remark" type="textarea" :rows="2" placeholder="展示在小程序礼包页底部" style="width: 360px" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="giftDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveGiftConfig">保存并生效</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Edit, Plus, Refresh, User, Check, Delete, Present } from '@element-plus/icons-vue'

/* ============ 新客礼包配置（小程序 NewMemberGift 页实时读取同 key） ============ */
const GIFT_KEY = 'new_member_gift_config'
const defaultGiftConfig = () => ({
  enabled: true,
  title: '新会员专属大礼包',
  points: 500,
  coupons: ['5元无门槛券', '满100减20券', '停车2小时券'] as string[],
  validDays: 15,
  remark: '注册即送，券在新会员专区领取，7天内在任意商户可用',
})
const giftConfig = reactive(defaultGiftConfig())
const giftDialogVisible = ref(false)
onMounted(() => {
  try {
    const saved = localStorage.getItem(GIFT_KEY)
    if (saved) Object.assign(giftConfig, JSON.parse(saved))
  } catch { /* 默认值 */ }
})
function saveGiftConfig() {
  localStorage.setItem(GIFT_KEY, JSON.stringify({ ...giftConfig }))
  giftDialogVisible.value = false
  ElMessage.success('新客礼包已保存，小程序注册页刷新即生效')
}

/* ============ 常量 ============ */
const LS_LEVELS = 'lw_vip_levels'
const LS_BENEFITS = 'lw_benefits'
const LS_GROWTH_VALIDITY = 'lw_growth_validity'

/** 主题色：参考 LabelLibrary.vue 的 THEME_COLOR_OPTIONS */
const LEVEL_THEME_COLOR_OPTIONS = [
  { label: '靛蓝', hex: '#6366f1' },
  { label: '翠绿', hex: '#10b981' },
  { label: '琥珀', hex: '#f59e0b' },
  { label: '赤陶', hex: '#ef4444' },
  { label: '深紫', hex: '#8b5cf6' },
  { label: '玫红', hex: '#ec4899' },
  { label: '青色', hex: '#14b8a6' },
  { label: '石墨', hex: '#1e293b' },
]

/** 等级级默认主题色 */
const levelThemeColors: Record<string, string> = {
  '普通会员': '#94a3b8',
  '银卡会员': '#94a3b8',
  '金卡会员': '#f59e0b',
  '钻石会员': '#6366f1',
  '黑卡会员': '#1e293b',
}

/* ============ 类型定义 ============ */
interface BenefitItem {
  code: string
  type: string
  name: string
  icon: string
  business: string
  value: string
  rule: string
  description: string
  levels: string[]
  configuredLevels: string[]
  status: number
  startTime: string
  endTime: string
  creator: string
  createTime: string
}

interface LevelGift {
  benefitCode: string
  count: number
}

interface VipLevel {
  id: string
  levelName: string
  levelCode: string
  levelNo: number
  upgradeMode: 'growth' | 'condition'
  growthThreshold: number
  upgradeCondition: string
  keepCondition: string
  benefitIds: string[]
  giftItems: LevelGift[]
  themeColor: string
  description: string
  sort: number
}

/* ============ localStorage 工具 ============ */
function loadLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}
function saveLS<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value))
}

/* ============ BenefitsManage 默认数据（用于迁移时 name 匹配） ============ */
const FALLBACK_BENEFITS: BenefitItem[] = [
  { code: 'BEN001', type: '折扣', name: '会员专享9.5折', icon: 'Discount', business: '百货/超市', value: '9.5折', rule: '银卡及以上会员消费享9.5折', description: '', levels: [], configuredLevels: [], status: 1, startTime: '', endTime: '', creator: '', createTime: '' },
  { code: 'BEN002', type: '折扣', name: '金卡8.8折特权', icon: 'Discount', business: '百货', value: '8.8折', rule: '', description: '', levels: [], configuredLevels: [], status: 1, startTime: '', endTime: '', creator: '', createTime: '' },
  { code: 'BEN003', type: '积分', name: '生日双倍积分', icon: 'Star', business: '全业态', value: '2倍积分', rule: '', description: '', levels: [], configuredLevels: [], status: 1, startTime: '', endTime: '', creator: '', createTime: '' },
  { code: 'BEN004', type: '积分', name: '黑卡5倍积分', icon: 'Star', business: '全业态', value: '5倍积分', rule: '', description: '', levels: [], configuredLevels: [], status: 1, startTime: '', endTime: '', creator: '', createTime: '' },
  { code: 'BEN005', type: '优惠券', name: '新会员注册礼包券', icon: 'Ticket', business: '全业态', value: '20元', rule: '', description: '', levels: [], configuredLevels: [], status: 1, startTime: '', endTime: '', creator: '', createTime: '' },
  { code: 'BEN006', type: '优惠券', name: '金卡月度专享券', icon: 'Ticket', business: '百货', value: '50元', rule: '', description: '', levels: [], configuredLevels: [], status: 1, startTime: '', endTime: '', creator: '', createTime: '' },
  { code: 'BEN007', type: '服务', name: '免费停车', icon: 'Van', business: '百货', value: '2-24小时', rule: '', description: '', levels: [], configuredLevels: [], status: 1, startTime: '', endTime: '', creator: '', createTime: '' },
  { code: 'BEN008', type: '服务', name: '机场贵宾厅', icon: 'Service', business: '增值服务', value: '6次/年', rule: '', description: '', levels: [], configuredLevels: [], status: 1, startTime: '', endTime: '', creator: '', createTime: '' },
  { code: 'BEN009', type: '积分', name: '升级积分奖励', icon: 'Star', business: '全业态', value: '50-2000积分', rule: '升级自动发放', description: '', levels: [], configuredLevels: [], status: 1, startTime: '', endTime: '', creator: '', createTime: '' },
  { code: 'BEN010', type: '优惠券', name: '升级专属优惠券', icon: 'Ticket', business: '全业态', value: '20-500元', rule: '升级自动发放', description: '', levels: [], configuredLevels: [], status: 1, startTime: '', endTime: '', creator: '', createTime: '' },
  { code: 'BEN011', type: '礼品', name: '升级实物礼品', icon: 'Gift', business: '全业态', value: '定制礼品', rule: '黑卡升级赠送', description: '', levels: [], configuredLevels: [], status: 1, startTime: '', endTime: '', creator: '', createTime: '' },
]

/** 从 localStorage 读取权益列表 */
const allBenefits = computed<BenefitItem[]>(() =>
  loadLS<BenefitItem[]>(LS_BENEFITS, FALLBACK_BENEFITS)
)

/* ============ 默认 5 条 mock 数据 ============ */
const DEFAULT_LEVELS: VipLevel[] = [
  {
    id: 'LEVEL_01',
    levelName: '普通会员',
    levelCode: 'LEVEL_01',
    levelNo: 1,
    upgradeMode: 'condition',
    growthThreshold: 0,
    upgradeCondition: '注册即获得',
    keepCondition: '无要求',
    benefitIds: ['BEN003', 'BEN005'],
    giftItems: [{ benefitCode: 'BEN009', count: 50 }],
    themeColor: '#94a3b8',
    description: '注册即享的基础会员等级',
    sort: 1,
  },
  {
    id: 'LEVEL_02',
    levelName: '银卡会员',
    levelCode: 'LEVEL_02',
    levelNo: 2,
    upgradeMode: 'growth',
    growthThreshold: 500,
    upgradeCondition: '',
    keepCondition: '保级周期内保持 500 成长值',
    benefitIds: ['BEN003', 'BEN005', 'BEN007', 'BEN001'],
    giftItems: [
      { benefitCode: 'BEN009', count: 100 },
      { benefitCode: 'BEN010', count: 1 },
    ],
    themeColor: '#94a3b8',
    description: '银卡会员专享 9.5 折及免费停车',
    sort: 2,
  },
  {
    id: 'LEVEL_03',
    levelName: '金卡会员',
    levelCode: 'LEVEL_03',
    levelNo: 3,
    upgradeMode: 'growth',
    growthThreshold: 5000,
    upgradeCondition: '',
    keepCondition: '保级周期内保持 3000 成长值',
    benefitIds: ['BEN003', 'BEN005', 'BEN007', 'BEN001', 'BEN002', 'BEN006'],
    giftItems: [
      { benefitCode: 'BEN009', count: 300 },
      { benefitCode: 'BEN010', count: 2 },
    ],
    themeColor: '#f59e0b',
    description: '金卡会员专享 8.8 折特权',
    sort: 3,
  },
  {
    id: 'LEVEL_04',
    levelName: '钻石会员',
    levelCode: 'LEVEL_04',
    levelNo: 4,
    upgradeMode: 'growth',
    growthThreshold: 15000,
    upgradeCondition: '',
    keepCondition: '保级周期内保持 8000 成长值',
    benefitIds: ['BEN003', 'BEN005', 'BEN007', 'BEN001', 'BEN002', 'BEN006', 'BEN008'],
    giftItems: [
      { benefitCode: 'BEN009', count: 800 },
      { benefitCode: 'BEN010', count: 1 },
    ],
    themeColor: '#6366f1',
    description: '钻石会员尊享机场贵宾厅服务',
    sort: 4,
  },
  {
    id: 'LEVEL_05',
    levelName: '黑卡会员',
    levelCode: 'LEVEL_05',
    levelNo: 5,
    upgradeMode: 'growth',
    growthThreshold: 50000,
    upgradeCondition: '',
    keepCondition: '保级周期内保持 30000 成长值',
    benefitIds: ['BEN001', 'BEN002', 'BEN003', 'BEN004', 'BEN005', 'BEN006', 'BEN007', 'BEN008'],
    giftItems: [
      { benefitCode: 'BEN009', count: 2000 },
      { benefitCode: 'BEN010', count: 1 },
      { benefitCode: 'BEN011', count: 1 },
    ],
    themeColor: '#1e293b',
    description: '黑卡会员顶级尊享，全场 5 倍积分',
    sort: 5,
  },
]

/* ============ 旧数据迁移 ============ */
function isOldFormat(item: any): boolean {
  // 旧格式有 benefits: string 或 gift: string 字段，没有 benefitIds
  return (
    (typeof item.benefits === 'string' && !item.benefitIds) ||
    (typeof item.gift === 'string' && !item.giftItems)
  )
}

/** 从权益名称反查 code */
function lookupBenefitCodesByNames(names: string[]): string[] {
  const list = allBenefits.value
  const codes: string[] = []
  names.forEach((name) => {
    const found = list.find((b) => b.name.includes(name) || name.includes(b.name))
    if (found) codes.push(found.code)
  })
  return codes
}

/** 从 code 反查权益项 */
function lookupBenefitByCode(code: string): BenefitItem | undefined {
  return allBenefits.value.find((b) => b.code === code)
}

/** 旧 benefits 纯文本 → benefitIds */
function migrateBenefitsText(text: string): string[] {
  if (!text) return []
  // 按 / 或 、或 , 或 空格+空格 切分
  const names = text.split(/[\/、,，]/).map((s) => s.trim()).filter(Boolean)
  return lookupBenefitCodesByNames(names)
}

/** 旧 gift 纯文本 → giftItems（新结构 benefitCode + count，匹配不到则留空） */
function migrateGiftText(text: string): LevelGift[] {
  if (!text) return []
  const items: LevelGift[] = []
  const list = allBenefits.value

  // 匹配积分 → 找 BEN009（升级积分奖励）或第一个 type=积分 的项
  const pointsMatch = text.match(/(\d+)\s*积分/)
  if (pointsMatch) {
    const benefitCode = list.find(b => b.code === 'BEN009')?.code || list.find(b => b.type === '积分')?.code
    if (benefitCode) items.push({ benefitCode, count: parseInt(pointsMatch[1]) })
  }
  // 匹配优惠券（XX元券、XX折券）
  const couponRegex = /([\d]+元[\u4e00-\u9fa5]*券|[一二三四五六七八九十百]+折券|专属券|礼包券|停车券)/g
  let cm: RegExpExecArray | null
  while ((cm = couponRegex.exec(text)) !== null) {
    const name = cm[1]
    const benefitCode = list.find(b => b.code === 'BEN010')?.code || list.find(b => b.type === '优惠券')?.code
    if (benefitCode && !items.some(i => i.benefitCode === benefitCode)) {
      items.push({ benefitCode, count: 1 })
    }
  }
  // 匹配实物礼品
  if (/实物|礼品/.test(text)) {
    const benefitCode = list.find(b => b.code === 'BEN011')?.code || list.find(b => b.type === '礼品')?.code
    if (benefitCode) items.push({ benefitCode, count: 1 })
  }
  return items
}

/** 把旧结构的 giftItems（有 type/name）转为新结构（benefitCode） */
function migrateGiftItems(items: any[]): LevelGift[] {
  if (!items || items.length === 0) return []
  const list = allBenefits.value
  return items
    .map((g: any): LevelGift | null => {
      // 新结构：已有 benefitCode
      if (g.benefitCode) {
        return { benefitCode: g.benefitCode, count: g.count ?? 1 }
      }
      // 旧结构：type + name，尝试反查 benefitCode
      const found = list.find((b) => {
        if (g.name && (b.name === g.name || b.name.includes(g.name) || g.name.includes(b.name))) return true
        if (g.type && ((b.type === '积分' && g.type === 'points') || (b.type === '优惠券' && g.type === 'coupon') || (b.type === '礼品' && g.type === 'physical'))) return true
        return false
      })
      if (found) return { benefitCode: found.code, count: g.count ?? 1 }
      // 按 type 兜底
      const byType = g.type === 'points'
        ? list.find(b => b.code === 'BEN009')?.code || list.find(b => b.type === '积分')?.code
        : g.type === 'coupon'
          ? list.find(b => b.code === 'BEN010')?.code || list.find(b => b.type === '优惠券')?.code
          : g.type === 'physical'
            ? list.find(b => b.code === 'BEN011')?.code || list.find(b => b.type === '礼品')?.code
            : undefined
      return byType ? { benefitCode: byType, count: g.count ?? 1 } : null
    })
    .filter((g): g is LevelGift => !!g)
}

/** 迁移单条等级 */
function migrateLevel(item: any): VipLevel {
  const benefitIds = isOldFormat(item)
    ? migrateBenefitsText(item.benefits || '')
    : (item.benefitIds || [])
  const giftItems = isOldFormat(item)
    ? migrateGiftText(item.gift || '')
    : migrateGiftItems(item.giftItems || [])

  // 根据等级名推断默认主题色
  const levelName = item.levelName || ''
  const themeColor = item.themeColor || levelThemeColors[levelName] || '#94a3b8'

  return {
    id: item.id || item.levelCode || `LEVEL_${String(item.sort || 0).padStart(2, '0')}`,
    levelName,
    levelCode: item.levelCode || '',
    levelNo: item.levelNo || item.sort || 0,
    upgradeMode: item.upgradeMode || (item.upgradeCondition ? 'condition' : 'growth'),
    growthThreshold: item.growthThreshold ?? 0,
    upgradeCondition: item.upgradeCondition || '',
    keepCondition: item.keepCondition || '',
    benefitIds,
    giftItems,
    themeColor,
    description: item.description || '',
    sort: item.sort || 1,
  }
}

/* ============ 初始化 / 加载 ============ */
function loadLevels(): VipLevel[] {
  const raw = loadLS<any[]>(LS_LEVELS, [])
  if (!raw || raw.length === 0) {
    return JSON.parse(JSON.stringify(DEFAULT_LEVELS))
  }
  const migrated = raw.map((it) => migrateLevel(it))
  // 如果有迁移，保存新版本
  const hasOld = raw.some((it) => isOldFormat(it))
  if (hasOld) {
    saveLS(LS_LEVELS, migrated)
  }
  return migrated
}

const tableData = ref<VipLevel[]>(loadLevels())

/* ============ 辅助函数 ============ */
function getUpgradeDesc(row: VipLevel): string {
  if (row.upgradeMode === 'growth') {
    return `成长值达到 ${row.growthThreshold.toLocaleString()} 自动升级`
  }
  return row.upgradeCondition || '—'
}

function getBenefitItems(row: VipLevel): BenefitItem[] {
  if (!row.benefitIds || row.benefitIds.length === 0) return []
  return row.benefitIds
    .map((code) => lookupBenefitByCode(code))
    .filter((b): b is BenefitItem => !!b)
}

function benefitTagHex(type: string): string {
  const map: Record<string, string> = {
    '折扣': '#fecaca',
    '积分': '#fde68a',
    '优惠券': '#bbf7d0',
    '服务': '#bfdbfe',
    '礼品': '#ddd6fe',
  }
  return map[type] || '#e2e8f0'
}

/** 根据 benefitCode 反查权益名称 */
function resolveBenefitName(code: string): string {
  if (!code) return '(未选)'
  const b = allBenefits.value.find(b => b.code === code)
  return b ? b.name : code
}

/** 升级礼包下拉选择后（预留联动钩子） */
function onGiftBenefitChange(_gift: LevelGift) {
  // 预留：未来可在这里联动自动填 count 等
}

/* ============ 重算成长值 ============ */
const recalcLoading = ref(false)
async function recalcAllGrowth() {
  try {
    recalcLoading.value = true
    await new Promise(r => setTimeout(r, 200))  // 演示系统：模拟重算延迟
    await new Promise((resolve) => setTimeout(resolve, 400))
    ElMessage.success('已触发重算全部会员成长值')
  } finally {
    recalcLoading.value = false
  }
}

async function recalcSingleLevel(row: VipLevel) {
  try {
    await ElMessageBox.confirm(
      `确认重算「${row.levelName}」下所有会员的成长值？`,
      '重算成长值',
      { type: 'warning' }
    )
    await new Promise(r => setTimeout(r, 200))  // 演示系统：模拟重算延迟
    await new Promise((resolve) => setTimeout(resolve, 300))
    ElMessage.success(`已触发「${row.levelName}」成长值重算`)
  } catch {
    /* 用户取消 */
  }
}

/* ============ 会员卡（Drawer） ============ */
const cardDrawerVisible = ref(false)
const cardForm = reactive({
  cardName: '泓盈会员卡',
  cardColor: '#409EFF',
  cardDesc: '泓盈会员体系统一卡面',
})

function handleEditCard() {
  cardDrawerVisible.value = true
}

function handleSaveCard() {
  if (!cardForm.cardName) {
    ElMessage.warning('请输入卡面名称')
    return
  }
  cardDrawerVisible.value = false
  ElMessage.success('会员卡配置保存成功')
}

/* ============ 等级编辑（Dialog） ============ */
const levelVisible = ref(false)
const isEditLevel = ref(false)

const emptyGift = (): LevelGift => ({ benefitCode: '', count: 1 })

const levelForm = reactive({
  levelName: '',
  levelCode: '',
  upgradeMode: 'condition' as 'condition' | 'growth',
  upgradeCondition: '',
  growthThreshold: 0,
  keepCondition: '',
  benefitIds: [] as string[],
  giftItems: [] as LevelGift[],
  themeColor: '#94a3b8',
  description: '',
  sort: 1,
})

function addGiftItem() {
  levelForm.giftItems.push(emptyGift())
}

function removeGiftItem(idx: number) {
  levelForm.giftItems.splice(idx, 1)
}

function resetLevelForm() {
  levelForm.levelName = ''
  levelForm.levelCode = ''
  levelForm.upgradeMode = 'condition'
  levelForm.upgradeCondition = ''
  levelForm.growthThreshold = 0
  levelForm.keepCondition = ''
  levelForm.benefitIds = []
  levelForm.giftItems = []
  levelForm.themeColor = '#94a3b8'
  levelForm.description = ''
  levelForm.sort = 1
}

function handleAddLevel() {
  resetLevelForm()
  isEditLevel.value = false
  levelForm.sort = tableData.value.length + 1
  levelForm.themeColor = '#6366f1'
  levelVisible.value = true
}

function handleEditLevel(row: VipLevel) {
  isEditLevel.value = true
  levelForm.levelName = row.levelName
  levelForm.levelCode = row.levelCode
  levelForm.upgradeMode = row.upgradeMode
  levelForm.upgradeCondition = row.upgradeCondition
  levelForm.growthThreshold = row.growthThreshold
  levelForm.keepCondition = row.keepCondition
  levelForm.benefitIds = [...row.benefitIds]
  levelForm.giftItems = row.giftItems
    ? row.giftItems.map((g) => ({ ...g }))
    : []
  levelForm.themeColor = row.themeColor
  levelForm.description = row.description
  levelForm.sort = row.sort
  levelVisible.value = true
}

function handleSaveLevel() {
  if (!levelForm.levelName) {
    ElMessage.warning('请填写必填项')
    return
  }
  if (levelForm.upgradeMode === 'growth' && !levelForm.growthThreshold) {
    ElMessage.warning('成长值升级模式请填写成长值阈值')
    return
  }
  if (levelForm.upgradeMode === 'condition' && !levelForm.upgradeCondition) {
    ElMessage.warning('条件升级模式请填写升级条件')
    return
  }
  // 清理空的 giftItems（benefitCode 没选的丢掉）
  const cleanGifts = levelForm.giftItems.filter((g) => g.benefitCode && g.count > 0)

  if (isEditLevel.value) {
    const idx = tableData.value.findIndex((i) => i.levelCode === levelForm.levelCode)
    if (idx !== -1) {
      tableData.value[idx] = {
        ...tableData.value[idx],
        levelName: levelForm.levelName,
        upgradeMode: levelForm.upgradeMode,
        upgradeCondition: levelForm.upgradeCondition,
        growthThreshold: levelForm.growthThreshold,
        keepCondition: levelForm.keepCondition,
        benefitIds: [...levelForm.benefitIds],
        giftItems: cleanGifts,
        themeColor: levelForm.themeColor,
        description: levelForm.description,
        sort: levelForm.sort,
      }
    }
    ElMessage.success('修改成功')
  } else {
    const maxCodeNum = Math.max(
      ...tableData.value.map((i) => {
        const n = parseInt((i.levelCode || 'LEVEL_00').split('_')[1])
        return isNaN(n) ? 0 : n
      }),
      0
    )
    const newCode = `LEVEL_${String(maxCodeNum + 1).padStart(2, '0')}`
    tableData.value.push({
      id: newCode,
      levelName: levelForm.levelName,
      levelCode: newCode,
      levelNo: tableData.value.length + 1,
      upgradeMode: levelForm.upgradeMode,
      upgradeCondition: levelForm.upgradeCondition,
      growthThreshold: levelForm.growthThreshold,
      keepCondition: levelForm.keepCondition,
      benefitIds: [...levelForm.benefitIds],
      giftItems: cleanGifts,
      themeColor: levelForm.themeColor,
      description: levelForm.description,
      sort: levelForm.sort,
    })
    ElMessage.success('创建成功')
  }

  // 持久化
  saveLS(LS_LEVELS, tableData.value)
  levelVisible.value = false
}

/* ============ 会员招募 ============ */
const recruitVisible = ref(false)
const recruitForm = reactive({
  name: '',
  channel: [] as string[],
  reward: '',
  dateRange: [] as string[],
  desc: '',
})

function handleRecruit() {
  recruitForm.name = ''
  recruitForm.channel = []
  recruitForm.reward = ''
  recruitForm.dateRange = []
  recruitForm.desc = ''
  recruitVisible.value = true
}

function handleSaveRecruit() {
  if (!recruitForm.name || !recruitForm.channel.length) {
    ElMessage.warning('请填写必填项')
    return
  }
  recruitVisible.value = false
  ElMessage.success('会员招募配置保存成功')
}

/* ============ 生命周期 ============ */
onMounted(() => {
  // 初始化后确保写入 localStorage
  saveLS(LS_LEVELS, tableData.value)
})
</script>

<style scoped>
.gift-unit {
  margin-left: 8px;
  font-size: 12px;
  color: #909399;
}
.page-container {
  padding: 16px;
  background: #f5f7fa;
  min-height: 100%;
}

.filter-bar {
  padding: 12px 16px;
  background: #fff;
  border-radius: 8px;
  margin-bottom: 12px;
  border: 1px solid #eef0f3;
}

.action-bar {
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
}

.table-container {
  background: #fff;
  border-radius: 8px;
  padding: 12px;
  border: 1px solid #eef0f3;
}

.level-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.5);
  flex-shrink: 0;
}

.text-muted {
  color: #909399;
  font-size: 12px;
}

.benefit-tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
}

.gift-items {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.gift-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #303133;
}

.theme-color-picker {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.theme-dot {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border: 2px solid transparent;
  transition: transform 0.15s, border-color 0.15s;
  color: #fff;
}

.theme-dot:hover {
  transform: scale(1.1);
}

.theme-dot.active {
  border-color: #303133;
  box-shadow: 0 0 0 2px #fff inset;
}

.form-item-tip {
  font-size: 12px;
  color: #909399;
  margin-top: 4px;
  line-height: 1;
}

.benefit-option {
  display: inline-flex;
  align-items: center;
}

.gift-sub-form {
  width: 100%;
  border: 1px dashed #dcdfe6;
  border-radius: 6px;
  padding: 12px;
  background: #fafbfc;
}

.gift-sub-row {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
}

.gift-sub-row:last-of-type {
  margin-bottom: 12px;
}

.mode-tip {
  font-size: 12px;
  color: #909399;
  margin-top: 4px;
}
</style>
