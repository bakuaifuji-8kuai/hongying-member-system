<template>
  <div class="page-container">
    <div class="table-container">
      <el-tabs v-model="activeTab" type="border-card">
        <el-tab-pane label="售卡门店规则" name="store-rule">
          <el-alert
            type="info"
            :closable="false"
            show-icon
            title="功能简介"
            description="售卡门店归属规则用于确定购物卡交易归属到哪个门店。系统将按照优先级从高到低依次匹配，命中第一条满足条件的规则即停止匹配。请合理规划规则优先级顺序。"
            style="margin-bottom: 16px"
          />
          <el-table :data="storeRuleList" border stripe style="width: 100%">
            <el-table-column type="index" label="序号" width="60" align="center" />
            <el-table-column label="状态" width="100" align="center">
              <template #default="{ row }">
                <el-switch v-model="row.enabled" active-text="启用" inactive-text="停用" />
              </template>
            </el-table-column>
            <el-table-column label="优先级" width="120" align="center">
              <template #default="{ row }">
                <el-input-number
                  v-model="row.priority"
                  :min="1"
                  :max="5"
                  controls-position="right"
                  size="small"
                  style="width: 100px"
                />
              </template>
            </el-table-column>
            <el-table-column label="归属规则" min-width="300">
              <template #default="{ row }">
                <div class="rule-title">{{ row.title }}</div>
                <div class="rule-desc">{{ row.description }}</div>
              </template>
            </el-table-column>
            <el-table-column label="指定门店" width="200" v-if="showStoreSelect">
              <template #default="{ row }">
                <el-select
                  v-if="row.id === 'no-result'"
                  v-model="row.storeId"
                  placeholder="请选择门店"
                  clearable
                  style="width: 100%"
                >
                  <el-option
                    v-for="s in storeOptions"
                    :key="s.value"
                    :label="s.label"
                    :value="s.value"
                  />
                </el-select>
                <span v-else style="color: #909399">—</span>
              </template>
            </el-table-column>
          </el-table>
          <div class="footer-bar">
            <el-button type="primary" @click="handleSaveStoreRule">
              <el-icon><component :is="'Check'" /></el-icon>保存规则
            </el-button>
          </div>
        </el-tab-pane>

        <el-tab-pane label="钱包支付设置" name="payment-setting">
          <el-form :model="paymentForm" label-width="220px" style="max-width: 720px">
            <el-divider content-position="left">购百钱包</el-divider>
            <el-form-item label="购百钱包支付状态">
              <el-switch
                v-model="paymentForm.goubai.enabled"
                active-text="开启"
                inactive-text="关闭"
              />
            </el-form-item>
            <el-form-item label="可用店铺">
              <el-select
                v-model="paymentForm.goubai.stores"
                multiple
                collapse-tags
                collapse-tags-tooltip
                placeholder="请选择可用店铺"
                style="width: 100%"
              >
                <el-option
                  v-for="s in storeOptions"
                  :key="s.value"
                  :label="s.label"
                  :value="s.value"
                />
              </el-select>
            </el-form-item>

            <el-divider content-position="left">超市钱包</el-divider>
            <el-form-item label="超市钱包支付状态">
              <el-switch
                v-model="paymentForm.supermarket.enabled"
                active-text="开启"
                inactive-text="关闭"
              />
            </el-form-item>
            <el-form-item label="可用商品">
              <el-select
                v-model="paymentForm.supermarket.products"
                multiple
                collapse-tags
                collapse-tags-tooltip
                placeholder="请选择可用商品分类"
                style="width: 100%"
              >
                <el-option
                  v-for="p in productOptions"
                  :key="p.value"
                  :label="p.label"
                  :value="p.value"
                />
              </el-select>
            </el-form-item>

            <el-divider content-position="left">第三方会员端钱包</el-divider>
            <el-form-item label="第三方会员端钱包支付状态">
              <el-switch
                v-model="paymentForm.thirdParty.enabled"
                active-text="开启"
                inactive-text="关闭"
              />
            </el-form-item>
            <el-form-item label="可用订单类型">
              <el-checkbox-group v-model="paymentForm.thirdParty.orderTypes">
                <el-checkbox
                  v-for="o in orderTypeOptions"
                  :key="o.value"
                  :label="o.value"
                >
                  {{ o.label }}
                </el-checkbox>
              </el-checkbox-group>
            </el-form-item>

            <el-form-item>
              <el-button type="primary" @click="handleSavePayment">
                <el-icon><component :is="'Check'" /></el-icon>保存设置
              </el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <el-tab-pane label="安全设置" name="security">
          <el-form :model="securityForm" label-width="200px" style="max-width: 640px">
            <el-divider content-position="left">支付密码错误锁定设置</el-divider>
            <el-form-item label="错误次数阈值">
              <el-input-number
                v-model="securityForm.lockThreshold"
                :min="1"
                :max="10"
                controls-position="right"
              />
              <span style="margin-left: 8px; color: #909399">次后锁定账户</span>
            </el-form-item>
            <el-form-item label="锁定时长">
              <el-input-number
                v-model="securityForm.lockDuration"
                :min="1"
                :max="72"
                controls-position="right"
              />
              <el-select
                v-model="securityForm.lockUnit"
                style="margin-left: 8px; width: 120px"
              >
                <el-option label="分钟" value="minute" />
                <el-option label="小时" value="hour" />
                <el-option label="天" value="day" />
              </el-select>
            </el-form-item>
            <el-form-item label="锁定通知方式">
              <el-checkbox-group v-model="securityForm.notifyWays">
                <el-checkbox label="sms">短信通知</el-checkbox>
                <el-checkbox label="email">邮件通知</el-checkbox>
                <el-checkbox label="wechat">微信通知</el-checkbox>
              </el-checkbox-group>
            </el-form-item>

            <el-divider content-position="left">免密支付限制设置</el-divider>
            <el-form-item label="单笔限额">
              <el-input-number
                v-model="securityForm.freePay.singleLimit"
                :min="0"
                :precision="2"
                controls-position="right"
                style="width: 200px"
              />
              <span style="margin-left: 8px; color: #909399">元</span>
            </el-form-item>
            <el-form-item label="每日累计限额">
              <el-input-number
                v-model="securityForm.freePay.dailyLimit"
                :min="0"
                :precision="2"
                controls-position="right"
                style="width: 200px"
              />
              <span style="margin-left: 8px; color: #909399">元</span>
            </el-form-item>
            <el-form-item label="免密时间窗口">
              <el-input-number
                v-model="securityForm.freePay.timeWindow"
                :min="1"
                :max="120"
                controls-position="right"
                style="width: 200px"
              />
              <span style="margin-left: 8px; color: #909399">分钟内</span>
            </el-form-item>
            <el-form-item label="免密支付笔数限制">
              <el-input-number
                v-model="securityForm.freePay.maxCount"
                :min="1"
                :max="100"
                controls-position="right"
                style="width: 200px"
              />
              <span style="margin-left: 8px; color: #909399">笔后需输入密码</span>
            </el-form-item>
            <el-form-item label="免密支付状态">
              <el-switch
                v-model="securityForm.freePay.enabled"
                active-text="允许"
                inactive-text="禁止"
              />
            </el-form-item>

            <el-form-item>
              <el-button type="primary" @click="handleSaveSecurity">
                <el-icon><component :is="'Check'" /></el-icon>保存设置
              </el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <el-tab-pane label="购卡/转赠规则" name="card-rule">
          <el-form :model="cardRuleForm" label-width="200px" style="max-width: 720px">
            <el-divider content-position="left">购卡额度设置</el-divider>
            <el-form-item label="单用户单日购卡上限">
              <el-input-number
                v-model="cardRuleForm.dailyLimit"
                :min="0"
                :precision="0"
                controls-position="right"
                style="width: 200px"
              />
              <span style="margin-left: 8px; color: #909399">元</span>
            </el-form-item>
            <el-form-item label="单用户单月购卡上限">
              <el-input-number
                v-model="cardRuleForm.monthlyLimit"
                :min="0"
                :precision="0"
                controls-position="right"
                style="width: 200px"
              />
              <span style="margin-left: 8px; color: #909399">元</span>
            </el-form-item>
            <el-form-item label="单笔最大购卡金额">
              <el-input-number
                v-model="cardRuleForm.singleMax"
                :min="0"
                :precision="0"
                controls-position="right"
                style="width: 200px"
              />
              <span style="margin-left: 8px; color: #909399">元</span>
            </el-form-item>
            <el-form-item label="可转赠张数">
              <el-input-number
                v-model="cardRuleForm.giftCount"
                :min="0"
                :max="100"
                controls-position="right"
                style="width: 200px"
              />
              <span style="margin-left: 8px; color: #909399">张</span>
            </el-form-item>
            <el-form-item label="可接收转赠张数">
              <el-input-number
                v-model="cardRuleForm.receiveGiftCount"
                :min="0"
                :max="100"
                controls-position="right"
                style="width: 200px"
              />
              <span style="margin-left: 8px; color: #909399">张</span>
            </el-form-item>
            <el-form-item label="单笔最小购卡金额">
              <el-input-number
                v-model="cardRuleForm.singleMin"
                :min="0"
                :precision="0"
                controls-position="right"
                style="width: 200px"
              />
              <span style="margin-left: 8px; color: #909399">元</span>
            </el-form-item>
            <el-form-item label="年度购卡累计上限">
              <el-input-number
                v-model="cardRuleForm.yearlyLimit"
                :min="0"
                :precision="0"
                controls-position="right"
                style="width: 200px"
              />
              <span style="margin-left: 8px; color: #909399">元</span>
            </el-form-item>

            <el-divider content-position="left">实名购卡设置</el-divider>
            <el-form-item label="实名购卡开关">
              <el-switch
                v-model="cardRuleForm.realName.enabled"
                active-text="开启"
                inactive-text="关闭"
              />
            </el-form-item>
            <el-form-item v-if="cardRuleForm.realName.enabled" label="未实名用户">
              <el-alert
                type="warning"
                :closable="false"
                show-icon
                :title="cardRuleForm.realName.description"
                style="width: 100%"
              />
            </el-form-item>

            <el-form-item>
              <el-button type="primary" @click="handleSaveCardRule">
                <el-icon><component :is="'Check'" /></el-icon>保存设置
              </el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'

const activeTab = ref('store-rule')

interface StoreRule {
  id: string
  enabled: boolean
  priority: number
  title: string
  description: string
  storeId?: string
}

const storeRuleList = ref<StoreRule[]>([
  {
    id: 'share-employee',
    enabled: true,
    priority: 1,
    title: '归属到分享员工所在门店',
    description: '顾客通过员工分享链接进入购卡页面，购卡订单将归属到该员工所属门店。适用于员工分销、裂变场景。',
  },
  {
    id: 'customer-location',
    enabled: true,
    priority: 2,
    title: '归属到顾客定位门店',
    description: '根据顾客移动端GPS定位匹配最近门店，购卡订单将归属到定位匹配的门店。',
  },
  {
    id: 'bind-employee',
    enabled: true,
    priority: 3,
    title: '归属到绑定员工所在门店',
    description: '顾客已与门店员工建立绑定关系，购卡订单将归属到绑定员工所在门店。',
  },
  {
    id: 'source-store',
    enabled: true,
    priority: 4,
    title: '归属到顾客开卡来源门店',
    description: '顾客首次开通钱包的门店即为归属门店，后续购卡订单均归属到开卡门店。',
  },
  {
    id: 'no-result',
    enabled: true,
    priority: 5,
    title: '无结果时归属到指定门店',
    description: '当以上规则均未匹配时，购卡订单将归属到指定的兜底门店。请确保已选择指定门店。',
    storeId: '',
  },
])

const showStoreSelect = computed(() => {
  return storeRuleList.value.some(r => r.id === 'no-result')
})

const storeOptions = [
  { label: '洋湖水街总店', value: 'S001' },
  { label: '龙城超市', value: 'S002' },
  { label: '城东分店', value: 'S003' },
  { label: '城西分店', value: 'S004' },
  { label: '麦当劳', value: 'S005' },
  { label: '罗森', value: 'S006' },
]

const productOptions = [
  { label: '生鲜食品', value: 'fresh' },
  { label: '日用百货', value: 'daily' },
  { label: '家电数码', value: 'appliance' },
  { label: '服装鞋帽', value: 'clothing' },
  { label: '食品饮料', value: 'food' },
]

const orderTypeOptions = [
  { label: '在线商城商品订单', value: 'mall' },
  { label: '线下POS商品订单', value: 'pos' },
  { label: '小程序收银订单', value: 'cashier' },
  { label: '到店自提订单', value: 'pickup' },
  { label: '外卖配送订单', value: 'takeout' },
]

interface PaymentForm {
  goubai: {
    enabled: boolean
    stores: string[]
  }
  supermarket: {
    enabled: boolean
    products: string[]
  }
  thirdParty: {
    enabled: boolean
    orderTypes: string[]
  }
}

const paymentForm = reactive<PaymentForm>({
  goubai: {
    enabled: true,
    stores: ['S001', 'S002', 'S003'],
  },
  supermarket: {
    enabled: true,
    products: ['fresh', 'daily'],
  },
  thirdParty: {
    enabled: false,
    orderTypes: ['mall', 'pickup'],
  },
})

interface SecurityForm {
  lockThreshold: number
  lockDuration: number
  lockUnit: string
  notifyWays: string[]
  freePay: {
    singleLimit: number
    dailyLimit: number
    timeWindow: number
    maxCount: number
    enabled: boolean
  }
}

const securityForm = reactive<SecurityForm>({
  lockThreshold: 5,
  lockDuration: 30,
  lockUnit: 'minute',
  notifyWays: ['sms'],
  freePay: {
    singleLimit: 200,
    dailyLimit: 1000,
    timeWindow: 30,
    maxCount: 5,
    enabled: true,
  },
})

interface CardRuleForm {
  dailyLimit: number
  monthlyLimit: number
  singleMax: number
  singleMin: number
  yearlyLimit: number
  giftCount: number
  receiveGiftCount: number
  realName: {
    enabled: boolean
    description: string
  }
}

const cardRuleForm = reactive<CardRuleForm>({
  dailyLimit: 5000,
  monthlyLimit: 30000,
  singleMax: 5000,
  singleMin: 100,
  yearlyLimit: 60000,
  giftCount: 10,
  receiveGiftCount: 10,
  realName: {
    enabled: false,
    description: '开启后，未完成实名认证的用户将无法购卡。请通知会员尽快完成实名认证以享购卡服务。',
  },
})

function handleSaveStoreRule() {
  ElMessage.success('售卡门店规则保存成功')
}

function handleSavePayment() {
  ElMessage.success('钱包支付设置保存成功')
}

function handleSaveSecurity() {
  ElMessage.success('安全设置保存成功')
}

function handleSaveCardRule() {
  ElMessage.success('购卡/转赠规则保存成功')
}
</script>

<style scoped lang="scss">
.rule-title {
  font-weight: 600;
  color: #303133;
  margin-bottom: 4px;
}

.rule-desc {
  font-size: 13px;
  color: #909399;
  line-height: 1.5;
}

.footer-bar {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}
</style>