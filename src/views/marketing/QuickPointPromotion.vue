<template>
  <div class="page-container">
    <div class="table-container">
      <el-tabs v-model="activeTab" class="promotion-tabs">
        <el-tab-pane label="微信/支付宝集成海报" name="integrated">
          <PosterPanel
            poster-type="integrated"
            :store="selectedStore"
            :store-list="storeList"
            v-model:store="selectedStore"
          />
        </el-tab-pane>
        <el-tab-pane label="微信推广海报" name="wechat">
          <PosterPanel
            poster-type="wechat"
            :store="selectedStore"
            :store-list="storeList"
            v-model:store="selectedStore"
          />
        </el-tab-pane>
        <el-tab-pane label="支付宝推广海报" name="alipay">
          <PosterPanel
            poster-type="alipay"
            :store="selectedStore"
            :store-list="storeList"
            v-model:store="selectedStore"
          />
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import PosterPanel from './QuickPointPromotionPanel.vue'

const activeTab = ref('integrated')
const selectedStore = ref('深圳花园格兰云天大酒店')
const storeList = [
  '深圳花园格兰云天大酒店',
  '洋湖水街-瑞幸咖啡',
  '洋湖水街-罗森',
]
</script>

<style scoped lang="scss">
.promotion-tabs {
  background: #fff;
  border-radius: 4px;
  padding: 0 20px;
}
</style>
