<template>
  <div class="page-container">
    <div class="filter-bar">
      <span class="page-title">超市订单设置</span>
      <el-button type="primary" @click="handleSave">
        <el-icon><component :is="'Check'" /></el-icon>
        <span>保存</span>
      </el-button>
    </div>

    <div class="table-container">
      <el-form :model="form" label-width="160px" style="max-width: 720px">
        <el-form-item label="配送时间">
          <el-time-picker
            v-model="form.deliveryStart"
            placeholder="开始时间"
            value-format="HH:mm"
            format="HH:mm"
            style="width: 120px"
          />
          <span class="unit-text">至</span>
          <el-time-picker
            v-model="form.deliveryEnd"
            placeholder="结束时间"
            value-format="HH:mm"
            format="HH:mm"
            style="width: 120px"
          />
        </el-form-item>
        <el-form-item label="拣货规则">
          <el-radio-group v-model="form.pickRule">
            <el-radio value="fifo">先进先出</el-radio>
            <el-radio value="nearest">就近优先</el-radio>
            <el-radio value="batch">批量拣货</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="自动取消时间">
          <el-input-number v-model="form.autoCancelMinutes" :min="5" :max="120" :step="5" />
          <span class="unit-text">分钟（未支付订单）</span>
        </el-form-item>
        <el-form-item label="缺货处理">
          <el-radio-group v-model="form.outOfStockRule">
            <el-radio value="refund">自动退款</el-radio>
            <el-radio value="replace">替换商品</el-radio>
            <el-radio value="contact">联系顾客</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="消息提醒">
          <el-switch v-model="form.messageReminder" active-text="开启" inactive-text="关闭" />
          <span v-if="form.messageReminder" class="unit-text">距自动关闭剩余</span>
          <el-input-number v-if="form.messageReminder" v-model="form.reminderMinutes" :min="1" :max="120" />
          <span v-if="form.messageReminder" class="unit-text">分钟时提醒</span>
        </el-form-item>
        <el-form-item label="订单抹零">
          <el-radio-group v-model="form.roundingRule">
            <el-radio value="none">不抹零</el-radio>
            <el-radio value="cent">抹分</el-radio>
            <el-radio value="dime">抹角</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="审核方式">
          <el-radio-group v-model="form.salesAuditType">
            <el-radio value="manual">人工审核</el-radio>
            <el-radio value="auto">自动审核</el-radio>
          </el-radio-group>
        </el-form-item>

        <el-divider content-position="left">售后订单设置</el-divider>

        <el-form-item label="售后审核方式">
          <el-radio-group v-model="form.afterSalesAuditType">
            <el-radio value="manual">人工审核</el-radio>
            <el-radio value="auto">自动审核</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="快递寄回时效">
          <el-input-number v-model="form.expressReturnDays" :min="1" :max="30" />
          <span class="unit-text">天（买家超过设定天数不填写快递单号将自动取消，默认7天）</span>
        </el-form-item>
        <el-form-item label="商家收货时效">
          <el-input-number v-model="form.merchantReceiveDays" :min="1" :max="30" />
          <span class="unit-text">天（商家超过设定天数未确认收货则自动收货，默认15天）</span>
        </el-form-item>
        <el-form-item label="到店退货时效">
          <el-input-number v-model="form.storeReturnDays" :min="1" :max="30" />
          <span class="unit-text">天（买家超过设定天数不退回门店则自动取消，默认7天）</span>
        </el-form-item>
        <el-form-item label="管理后台退货时效">
          <el-input-number v-model="form.adminReturnDays" :min="1" :max="90" />
          <span class="unit-text">天（订单完成后，管理后台支持退货时效）</span>
        </el-form-item>
        <el-form-item label="顾客端退货时效">
          <el-input-number v-model="form.customerReturnDays" :min="1" :max="90" />
          <span class="unit-text">天（订单完成后，顾客端支持申请退货时效）</span>
        </el-form-item>
        <el-form-item label="售后原因">
          <div class="reason-list">
            <div v-for="(reason, index) in form.afterSalesReasons" :key="index" class="reason-item">
              <el-input v-model="reason.name" placeholder="请输入售后原因" style="width: 200px" />
              <el-checkbox v-model="reason.refundShipping">是否退运费</el-checkbox>
              <el-button type="danger" link size="small" @click="removeAfterSalesReason(index)">删除</el-button>
            </div>
            <el-button type="primary" link size="small" @click="addAfterSalesReason">+ 添加售后原因</el-button>
          </div>
        </el-form-item>
        <el-form-item label="取消订单原因">
          <div class="reason-list">
            <div v-for="(reason, index) in form.cancelReasons" :key="index" class="reason-item">
              <el-input v-model="reason.name" placeholder="请输入取消订单原因" style="width: 200px" />
              <el-checkbox v-model="reason.refundShipping" disabled>可退运费</el-checkbox>
              <el-button type="danger" link size="small" @click="removeCancelReason(index)">删除</el-button>
            </div>
            <el-button type="primary" link size="small" @click="addCancelReason">+ 添加取消订单原因</el-button>
          </div>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSave">
            <el-icon><component :is="'Check'" /></el-icon>
            <span>保存</span>
          </el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'

const form = reactive<{
  deliveryStart: string
  deliveryEnd: string
  pickRule: string
  autoCancelMinutes: number
  outOfStockRule: string
  messageReminder: boolean
  reminderMinutes: number
  roundingRule: string
  salesAuditType: string
  afterSalesAuditType: string
  expressReturnDays: number
  merchantReceiveDays: number
  storeReturnDays: number
  adminReturnDays: number
  customerReturnDays: number
  afterSalesReasons: { name: string; refundShipping: boolean }[]
  cancelReasons: { name: string; refundShipping: boolean }[]
}>({
  deliveryStart: '09:00',
  deliveryEnd: '21:00',
  pickRule: 'fifo',
  autoCancelMinutes: 30,
  outOfStockRule: 'contact',
  messageReminder: false,
  reminderMinutes: 10,
  roundingRule: 'none',
  salesAuditType: 'auto',
  afterSalesAuditType: 'auto',
  expressReturnDays: 7,
  merchantReceiveDays: 15,
  storeReturnDays: 7,
  adminReturnDays: 30,
  customerReturnDays: 15,
  afterSalesReasons: [
    { name: '商品质量问题', refundShipping: true },
    { name: '七天无理由退换货', refundShipping: true },
    { name: '商品与描述不符', refundShipping: true },
  ],
  cancelReasons: [
    { name: '不想要了', refundShipping: true },
    { name: '拍错/多拍', refundShipping: true },
  ],
})

function addAfterSalesReason() {
  form.afterSalesReasons.push({ name: '', refundShipping: false })
}
function removeAfterSalesReason(index: number) {
  form.afterSalesReasons.splice(index, 1)
}
function addCancelReason() {
  form.cancelReasons.push({ name: '', refundShipping: true })
}
function removeCancelReason(index: number) {
  form.cancelReasons.splice(index, 1)
}

function handleSave() {
  ElMessage.success('超市订单设置保存成功')
}
function handleReset() {
  form.deliveryStart = '09:00'
  form.deliveryEnd = '21:00'
  form.pickRule = 'fifo'
  form.autoCancelMinutes = 30
  form.outOfStockRule = 'contact'
  form.messageReminder = false
  form.reminderMinutes = 10
  form.roundingRule = 'none'
  form.salesAuditType = 'auto'
  form.afterSalesAuditType = 'auto'
  form.expressReturnDays = 7
  form.merchantReceiveDays = 15
  form.storeReturnDays = 7
  form.adminReturnDays = 30
  form.customerReturnDays = 15
  form.afterSalesReasons = [
    { name: '商品质量问题', refundShipping: true },
    { name: '七天无理由退换货', refundShipping: true },
    { name: '商品与描述不符', refundShipping: true },
  ]
  form.cancelReasons = [
    { name: '不想要了', refundShipping: true },
    { name: '拍错/多拍', refundShipping: true },
  ]
  ElMessage.info('已重置')
}
</script>

<style scoped lang="scss">
.page-title {
  font-size: 16px;
  font-weight: 600;
}
.unit-text {
  margin: 0 8px;
  color: #606266;
}
.reason-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.reason-item {
  display: flex;
  align-items: center;
  gap: 12px;
}
</style>
