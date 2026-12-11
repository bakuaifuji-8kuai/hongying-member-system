<template>
  <div class="page-container">
    <div class="filter-bar">
      <span class="page-title">商品服务设置</span>
      <el-button type="primary" @click="handleSave">
        <el-icon><component :is="'Check'" /></el-icon>
        <span>保存</span>
      </el-button>
    </div>

    <div class="table-container">
      <el-form :model="form" label-width="160px" style="max-width: 720px">
        <el-form-item label="默认服务标签">
          <el-checkbox-group v-model="form.defaultServices">
            <el-checkbox value="instantDelivery">极速达</el-checkbox>
            <el-checkbox value="nextDay">次日达</el-checkbox>
            <el-checkbox value="storePickup">门店自提</el-checkbox>
            <el-checkbox value="return7">7天无理由退换</el-checkbox>
            <el-checkbox value="authentic">正品保障</el-checkbox>
            <el-checkbox value="memberPrice">会员专享价</el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        <el-form-item label="服务展示位置">
          <el-checkbox-group v-model="form.displayPositions">
            <el-checkbox value="detail">商品详情页</el-checkbox>
            <el-checkbox value="cart">购物车</el-checkbox>
            <el-checkbox value="order">下单页</el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        <el-form-item label="极速达服务">
          <el-switch v-model="form.instantEnabled" active-text="开启" inactive-text="关闭" />
        </el-form-item>
        <el-form-item v-if="form.instantEnabled" label="极速达时效">
          <el-input-number v-model="form.instantHours" :min="1" :max="6" />
          <span class="unit-text">小时内送达</span>
        </el-form-item>
        <el-form-item v-if="form.instantEnabled" label="极速达覆盖范围">
          <el-input-number v-model="form.instantDistance" :min="1" :max="20" />
          <span class="unit-text">公里</span>
        </el-form-item>
        <el-form-item label="退换货有效期">
          <el-input-number v-model="form.returnDays" :min="1" :max="30" />
          <span class="unit-text">天</span>
        </el-form-item>
        <el-form-item label="正品保障赔付">
          <el-radio-group v-model="form.compensationRule">
            <el-radio value="ten">假一赔十</el-radio>
            <el-radio value="three">假一赔三</el-radio>
            <el-radio value="refund">仅退款</el-radio>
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
  defaultServices: ['instantDelivery', 'nextDay', 'storePickup', 'return7', 'authentic'],
  displayPositions: ['detail', 'cart', 'order'],
  instantEnabled: true,
  instantHours: 2,
  instantDistance: 3,
  returnDays: 7,
  compensationRule: 'ten',
})

function handleSave() {
  ElMessage.success('商品服务设置保存成功')
}
function handleReset() {
  form.defaultServices = ['instantDelivery', 'nextDay', 'storePickup', 'return7', 'authentic']
  form.displayPositions = ['detail', 'cart', 'order']
  form.instantEnabled = true
  form.instantHours = 2
  form.instantDistance = 3
  form.returnDays = 7
  form.compensationRule = 'ten'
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
</style>
