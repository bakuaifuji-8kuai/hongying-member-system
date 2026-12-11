<template>
  <div class="page-container">
    <!-- 顶部筛选 -->
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="门店">
          <el-select v-model="filterForm.store" placeholder="全部门店" clearable style="width: 200px">
            <el-option label="全部" value="" />
            <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
            <el-option label="洋湖水街-麦当劳" value="洋湖水街-麦当劳" />
            <el-option label="洋湖水街-罗森" value="洋湖水街-罗森" />
            <el-option label="天心阁古玩城-永和大王" value="天心阁古玩城-永和大王" />
          </el-select>
        </el-form-item>
        <el-form-item label="区域">
          <el-select v-model="filterForm.region" placeholder="全部区域" clearable style="width: 160px">
            <el-option label="全部" value="" />
            <el-option label="华南区" value="华南区" />
            <el-option label="华东区" value="华东区" />
            <el-option label="华北区" value="华北区" />
            <el-option label="西南区" value="西南区" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 标签页 -->
    <div class="table-container">
      <el-tabs v-model="activeTab" @tab-change="handleTabChange">
        <el-tab-pane label="人口属性" name="demographic" />
        <el-tab-pane label="行为习惯" name="behavior" />
        <el-tab-pane label="用户价值" name="value" />
        <el-tab-pane label="消费偏好" name="preference" />
        <el-tab-pane label="营销互动" name="marketing" />
        <el-tab-pane label="个人喜好" name="personal" />
      </el-tabs>

      <el-row :gutter="16">
        <el-col v-for="item in currentTags" :key="item.name" :span="8">
          <div class="tag-stat-card">
            <div class="tag-header">
              <span class="tag-name">{{ item.name }}</span>
              <el-tag size="small" :type="item.trend > 0 ? 'success' : 'danger'">
                {{ item.trend > 0 ? '+' : '' }}{{ item.trend }}%
              </el-tag>
            </div>
            <div class="tag-value">{{ item.count.toLocaleString() }}</div>
            <div class="tag-ratio">
              <span class="ratio-label">占比</span>
              <el-progress :percentage="item.ratio" :color="item.color" :stroke-width="8" :show-text="false" />
              <span class="ratio-text">{{ item.ratio }}%</span>
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'

const filterForm = reactive({
  store: '',
  region: '',
})

const activeTab = ref('demographic')

interface TagStat {
  name: string
  count: number
  ratio: number
  trend: number
  color: string
}

const tagData: Record<string, TagStat[]> = {
  demographic: [
    { name: '男性', count: 56432, ratio: 44, trend: 2.3, color: '#1890ff' },
    { name: '女性', count: 72024, ratio: 56, trend: -2.3, color: '#eb2f96' },
    { name: '18-25岁', count: 25691, ratio: 20, trend: 5.6, color: '#52c41a' },
    { name: '26-35岁', count: 51482, ratio: 40, trend: 1.2, color: '#1890ff' },
    { name: '36-45岁', count: 32011, ratio: 25, trend: -1.8, color: '#faad14' },
    { name: '46岁以上', count: 19272, ratio: 15, trend: -3.2, color: '#f5222d' },
    { name: '已婚', count: 82345, ratio: 64, trend: 1.5, color: '#722ed1' },
    { name: '未婚', count: 46111, ratio: 36, trend: -1.5, color: '#13c2c2' },
  ],
  behavior: [
    { name: '高频到店', count: 32156, ratio: 25, trend: 3.5, color: '#52c41a' },
    { name: '中频到店', count: 64231, ratio: 50, trend: 1.2, color: '#1890ff' },
    { name: '低频到店', count: 32069, ratio: 25, trend: -2.8, color: '#faad14' },
    { name: '线上活跃', count: 57891, ratio: 45, trend: 6.2, color: '#1890ff' },
    { name: '线下活跃', count: 45231, ratio: 35, trend: -1.5, color: '#f5222d' },
    { name: '全渠道活跃', count: 25634, ratio: 20, trend: 4.8, color: '#722ed1' },
    { name: '夜间消费', count: 38564, ratio: 30, trend: 2.1, color: '#13c2c2' },
    { name: '周末消费', count: 76321, ratio: 59, trend: 1.8, color: '#eb2f96' },
  ],
  value: [
    { name: '高价值', count: 12856, ratio: 10, trend: 4.2, color: '#f5222d' },
    { name: '中高价值', count: 25634, ratio: 20, trend: 2.5, color: '#faad14' },
    { name: '中价值', count: 51482, ratio: 40, trend: 1.1, color: '#1890ff' },
    { name: '中低价值', count: 25691, ratio: 20, trend: -2.3, color: '#52c41a' },
    { name: '低价值', count: 12793, ratio: 10, trend: -3.5, color: '#13c2c2' },
    { name: '已流失', count: 5234, ratio: 4, trend: -5.6, color: '#722ed1' },
    { name: '潜在流失', count: 8956, ratio: 7, trend: -1.8, color: '#eb2f96' },
    { name: '高潜力', count: 10234, ratio: 8, trend: 3.8, color: '#1890ff' },
  ],
  preference: [
    { name: '服饰爱好者', count: 45632, ratio: 35, trend: 2.3, color: '#1890ff' },
    { name: '美妆爱好者', count: 32156, ratio: 25, trend: 5.6, color: '#eb2f96' },
    { name: '母婴客群', count: 19272, ratio: 15, trend: 3.2, color: '#52c41a' },
    { name: '食品采购', count: 38564, ratio: 30, trend: 1.5, color: '#faad14' },
    { name: '家居达人', count: 12856, ratio: 10, trend: -1.2, color: '#722ed1' },
    { name: '数码电子', count: 8956, ratio: 7, trend: 4.8, color: '#13c2c2' },
    { name: '运动健身', count: 15623, ratio: 12, trend: 6.2, color: '#f5222d' },
    { name: '奢侈品偏好', count: 5234, ratio: 4, trend: 2.8, color: '#faad14' },
  ],
  marketing: [
    { name: '优惠券敏感', count: 64231, ratio: 50, trend: 3.5, color: '#f5222d' },
    { name: '积分活跃', count: 51482, ratio: 40, trend: 2.1, color: '#faad14' },
    { name: '活动参与', count: 38564, ratio: 30, trend: 5.8, color: '#1890ff' },
    { name: '内容互动', count: 25634, ratio: 20, trend: 4.2, color: '#52c41a' },
    { name: '社交分享', count: 12856, ratio: 10, trend: 6.5, color: '#722ed1' },
    { name: '推荐转化', count: 8956, ratio: 7, trend: 3.2, color: '#13c2c2' },
    { name: '会员日活跃', count: 45632, ratio: 35, trend: 1.8, color: '#eb2f96' },
    { name: '新品关注', count: 19272, ratio: 15, trend: 2.5, color: '#1890ff' },
  ],
  personal: [
    { name: '健康养生', count: 25634, ratio: 20, trend: 4.5, color: '#52c41a' },
    { name: '旅游出行', count: 32156, ratio: 25, trend: 3.2, color: '#1890ff' },
    { name: '美食达人', count: 45632, ratio: 35, trend: 2.1, color: '#faad14' },
    { name: '宠物爱好者', count: 12856, ratio: 10, trend: 5.8, color: '#722ed1' },
    { name: '摄影爱好者', count: 8956, ratio: 7, trend: 3.6, color: '#13c2c2' },
    { name: '阅读学习', count: 19272, ratio: 15, trend: 1.5, color: '#f5222d' },
    { name: '音乐爱好', count: 15623, ratio: 12, trend: 2.8, color: '#eb2f96' },
  ],
}

const currentTags = computed(() => tagData[activeTab.value] || [])

function handleSearch() {
  ElMessage.success('筛选已应用')
}

function handleReset() {
  filterForm.store = ''
  filterForm.region = ''
}

function handleTabChange() {}
</script>

<style scoped lang="scss">
.filter-form {
  display: flex;
  flex-wrap: wrap;
  gap: 0;
}

.tag-stat-card {
  background: #fff;
  border-radius: 4px;
  padding: 16px;
  margin-bottom: 16px;
  border: 1px solid #ebeef5;

  .tag-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;

    .tag-name {
      font-size: 14px;
      font-weight: 600;
      color: #303133;
    }
  }

  .tag-value {
    font-size: 24px;
    font-weight: 600;
    color: #303133;
    margin-bottom: 12px;
  }

  .tag-ratio {
    display: flex;
    align-items: center;
    gap: 8px;

    .ratio-label {
      font-size: 12px;
      color: #909399;
      width: 30px;
    }

    .el-progress {
      flex: 1;
    }

    .ratio-text {
      font-size: 12px;
      color: #606266;
      width: 36px;
      text-align: right;
    }
  }
}
</style>
