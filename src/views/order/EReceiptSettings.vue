<template>
  <div class="page-container">
    <div class="filter-bar">
      <span class="page-title">电子小票设置</span>
      <el-button type="primary" @click="handleSave">
        <el-icon><component :is="'Check'" /></el-icon>
        <span>保存</span>
      </el-button>
    </div>

    <div class="table-container">
      <el-form :model="form" label-width="160px" style="max-width: 720px">
        <el-form-item label="小票模板">
          <el-select v-model="form.template" placeholder="请选择小票模板" style="width: 240px">
            <el-option label="标准模板" value="standard" />
            <el-option label="简约模板" value="simple" />
            <el-option label="营销模板" value="marketing" />
          </el-select>
        </el-form-item>
        <el-form-item label="推送方式">
          <el-checkbox-group v-model="form.pushChannels">
            <el-checkbox value="wechat">微信</el-checkbox>
            <el-checkbox value="sms">短信</el-checkbox>
            <el-checkbox value="app">APP消息</el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        <el-form-item label="推送时机">
          <el-radio-group v-model="form.pushTiming">
            <el-radio value="instant">支付完成后立即推送</el-radio>
            <el-radio value="delay">支付完成后5分钟推送</el-radio>
            <el-radio value="manual">不自动推送</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="展示内容">
          <el-checkbox-group v-model="form.displayItems">
            <el-checkbox value="storeInfo">门店信息</el-checkbox>
            <el-checkbox value="goodsList">商品清单</el-checkbox>
            <el-checkbox value="amountDetail">金额明细</el-checkbox>
            <el-checkbox value="qrcode">二维码</el-checkbox>
            <el-checkbox value="points">积分信息</el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        <el-divider content-position="left">各端显示订单配置</el-divider>

        <el-form-item label="商城后台显示订单">
          <el-checkbox-group v-model="form.mallBackendDisplay">
            <el-checkbox value="mall">商城订单</el-checkbox>
            <el-checkbox value="coupon">优惠券订单</el-checkbox>
            <el-checkbox value="external">外部订单</el-checkbox>
          </el-checkbox-group>
          <span class="unit-text">商城后台默认全部订单，可通过权限管控可见员工范围</span>
        </el-form-item>
        <el-form-item label="店铺后台显示订单">
          <el-checkbox-group v-model="form.shopBackendDisplay">
            <el-checkbox value="mall" disabled>商城订单</el-checkbox>
            <el-checkbox value="coupon" disabled>优惠券订单</el-checkbox>
            <el-checkbox value="external">外部订单</el-checkbox>
          </el-checkbox-group>
          <span class="unit-text">默认勾选商城订单、优惠券订单且不可反勾选；外部订单可配置是否显示</span>
        </el-form-item>
        <el-form-item v-if="form.shopBackendDisplay.includes('external')" label="店铺后台外部订单范围">
          <el-radio-group v-model="form.shopBackendExternalScope">
            <el-radio value="all">全部外部订单</el-radio>
            <el-radio value="authorized">仅授权店铺订单</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="导购端显示订单">
          <el-checkbox-group v-model="form.guideDisplay">
            <el-checkbox value="mall" disabled>商城订单</el-checkbox>
            <el-checkbox value="coupon" disabled>优惠券订单</el-checkbox>
            <el-checkbox value="external">外部订单</el-checkbox>
          </el-checkbox-group>
          <span class="unit-text">默认勾选商城订单、优惠券订单且不可反勾选；外部订单可配置是否显示</span>
        </el-form-item>
        <el-form-item v-if="form.guideDisplay.includes('external')" label="导购端外部订单范围">
          <el-radio-group v-model="form.guideExternalScope">
            <el-radio value="all">全部外部订单</el-radio>
            <el-radio value="authorized">仅授权店铺订单</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="顾客端显示订单">
          <el-checkbox-group v-model="form.customerDisplay">
            <el-checkbox value="mall" disabled>商城订单</el-checkbox>
            <el-checkbox value="coupon" disabled>优惠券订单</el-checkbox>
            <el-checkbox value="external">外部订单</el-checkbox>
          </el-checkbox-group>
          <span class="unit-text">默认勾选商城订单、优惠券订单且不可反勾选；外部订单可配置是否显示</span>
        </el-form-item>
        <el-form-item v-if="form.customerDisplay.includes('external')" label="顾客端外部订单范围">
          <el-radio-group v-model="form.customerExternalScope">
            <el-radio value="all">全部外部订单</el-radio>
            <el-radio value="authorized">仅授权店铺订单</el-radio>
          </el-radio-group>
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

const form = reactive({
  template: 'standard',
  pushChannels: ['wechat', 'app'],
  pushTiming: 'instant',
  displayItems: ['storeInfo', 'goodsList', 'amountDetail', 'qrcode'],
  mallBackendDisplay: ['mall', 'coupon', 'external'],
  shopBackendDisplay: ['mall', 'coupon'],
  shopBackendExternalScope: 'authorized',
  guideDisplay: ['mall', 'coupon'],
  guideExternalScope: 'authorized',
  customerDisplay: ['mall', 'coupon'],
  customerExternalScope: 'authorized',
})

function handleSave() {
  ElMessage.success('电子小票设置保存成功')
}
function handleReset() {
  form.template = 'standard'
  form.pushChannels = ['wechat', 'app']
  form.pushTiming = 'instant'
  form.displayItems = ['storeInfo', 'goodsList', 'amountDetail', 'qrcode']
  form.mallBackendDisplay = ['mall', 'coupon', 'external']
  form.shopBackendDisplay = ['mall', 'coupon']
  form.shopBackendExternalScope = 'authorized'
  form.guideDisplay = ['mall', 'coupon']
  form.guideExternalScope = 'authorized'
  form.customerDisplay = ['mall', 'coupon']
  form.customerExternalScope = 'authorized'
  ElMessage.info('已重置')
}
</script>

<style scoped lang="scss">
.page-title {
  font-size: 16px;
  font-weight: 600;
}
.unit-text {
  margin-left: 8px;
  color: #606266;
  font-size: 13px;
}
</style>
