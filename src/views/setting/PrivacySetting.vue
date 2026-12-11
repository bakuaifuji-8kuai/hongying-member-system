<template>
  <div class="page-container">
    <div class="table-container">
      <h3 class="page-title">隐私及售后</h3>
      <el-tabs v-model="activeTab" type="border-card">
        <el-tab-pane label="隐私政策" name="privacy">
          <el-input v-model="content.privacy" type="textarea" :rows="16" placeholder="请输入隐私政策内容" />
        </el-tab-pane>
        <el-tab-pane label="售后政策" name="afterSale">
          <el-input v-model="content.afterSale" type="textarea" :rows="16" placeholder="请输入售后政策内容" />
        </el-tab-pane>
        <el-tab-pane label="用户协议" name="agreement">
          <el-input v-model="content.agreement" type="textarea" :rows="16" placeholder="请输入用户协议内容" />
        </el-tab-pane>
        <el-tab-pane label="退换货规则" name="refund">
          <el-input v-model="content.refund" type="textarea" :rows="16" placeholder="请输入退换货规则内容" />
        </el-tab-pane>
      </el-tabs>
      <div style="margin-top: 16px">
        <el-button type="primary" @click="handleSave">保存</el-button>
        <el-button @click="handleReset">重置</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

const activeTab = ref('privacy')

const content = reactive({
  privacy: '本隐私政策说明我们如何收集、使用、存储和保护用户的个人信息。用户在使用本系统服务时，我们可能会收集必要的身份信息、联系方式、交易记录等，仅用于提供服务、优化体验及合规要求。',
  afterSale: '我们提供7天无理由退货、15天换货服务。商品存在质量问题的，用户可在签收后30天内申请售后。售后申请需提供订单号、商品照片及相关凭证，客服将在2个工作日内处理。',
  agreement: '用户在使用本系统前，请仔细阅读本用户协议。用户注册、登录或使用本系统服务，即视为同意本协议全部条款。用户应遵守国家法律法规，不得利用本系统从事违法违规活动。',
  refund: '退款将在售后审核通过后原路退回，一般3-7个工作日到账。使用积分或优惠券支付的订单，退款时积分和优惠券将按原规则返还或作废。特殊商品（如定制商品、生鲜食品）不支持退换货。',
})

function handleSave() { ElMessage.success('隐私及售后配置已保存') }
function handleReset() {
  content.privacy = ''
  content.afterSale = ''
  content.agreement = ''
  content.refund = ''
}
</script>
