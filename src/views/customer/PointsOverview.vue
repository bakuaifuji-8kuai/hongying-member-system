<template>
  <div class="points-overview">
    <div class="page-header">
      <h2>积分总览</h2>
    </div>

    <el-row :gutter="20">
      <!-- 总积分卡片 -->
      <el-col :xs="24" :sm="12" :md="8">
        <el-card class="stat-card stat-total" shadow="hover" @click="goToIntegralList">
          <div class="stat-content">
            <div class="stat-icon total-icon">
              <el-icon :size="32"><Coin /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ totalPoints.toLocaleString() }}</div>
              <div class="stat-label">总积分</div>
            </div>
            <el-icon class="stat-arrow"><ArrowRight /></el-icon>
          </div>
        </el-card>
      </el-col>

      <!-- 本期获取积分 -->
      <el-col :xs="24" :sm="12" :md="8">
        <el-card class="stat-card stat-earned" shadow="hover">
          <div class="stat-content">
            <div class="stat-icon earned-icon">
              <el-icon :size="32"><TrendCharts /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ earnedPoints.toLocaleString() }}</div>
              <div class="stat-label">本期获取积分</div>
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 本期消耗积分 -->
      <el-col :xs="24" :sm="12" :md="8">
        <el-card class="stat-card stat-used" shadow="hover">
          <div class="stat-content">
            <div class="stat-icon used-icon">
              <el-icon :size="32"><Wallet /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ usedPoints.toLocaleString() }}</div>
              <div class="stat-label">本期消耗积分</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 积分明细表格 -->
    <el-card class="detail-card" shadow="never">
      <div class="detail-header">
        <h3>会员积分明细</h3>
        <el-button type="primary" size="small" @click="goToIntegralList">查看全部积分流水</el-button>
      </div>

      <el-table :data="memberPointsList" stripe style="width: 100%" size="default">
        <el-table-column prop="memberId" label="会员ID" min-width="90" />
        <el-table-column prop="memberName" label="会员昵称" min-width="110" />
        <el-table-column prop="phone" label="手机号" min-width="120" />
        <el-table-column prop="level" label="会员等级" width="100">
          <template #default="{ row }">
            <el-tag :type="getLevelTagType(row.level)" size="small">{{ row.level }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="totalPoints" label="总积分" min-width="110" align="right">
          <template #default="{ row }">
            <span class="points-value" @click="viewMemberPoints(row)">{{ row.totalPoints.toLocaleString() }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="availablePoints" label="可用积分" min-width="110" align="right">
          <template #default="{ row }">
            <span class="available-value">{{ row.availablePoints.toLocaleString() }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="frozenPoints" label="冻结积分" min-width="110" align="right">
          <template #default="{ row }">
            <span class="frozen-value">{{ row.frozenPoints.toLocaleString() }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="lastUpdate" label="最后更新时间" min-width="150" />
        <el-table-column label="操作" width="110" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="viewMemberPoints(row)">查看流水</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-wrapper">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>

    <!-- 快捷操作 -->
    <el-card class="quick-card" shadow="never">
      <h3>快捷操作</h3>
      <el-row :gutter="16">
        <el-col :xs="12" :sm="8" :md="6">
          <el-button class="quick-btn" type="primary" plain @click="$router.push('/customer/integral-settings')">
            <el-icon><Edit /></el-icon>积分调整
          </el-button>
        </el-col>
        <el-col :xs="12" :sm="8" :md="6">
          <el-button class="quick-btn" type="success" plain @click="$router.push('/customer/integral-list')">
            <el-icon><List /></el-icon>积分流水
          </el-button>
        </el-col>
        <el-col :xs="12" :sm="8" :md="6">
          <el-button class="quick-btn" type="warning" plain @click="$router.push('/customer/full-integral')">
            <el-icon><Present /></el-icon>满额积分
          </el-button>
        </el-col>
        <el-col :xs="12" :sm="8" :md="6">
          <el-button class="quick-btn" type="danger" plain @click="$router.push('/customer/multiple-integral')">
            <el-icon><Medal /></el-icon>多倍积分
          </el-button>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import {
  Coin,
  TrendCharts,
  Wallet,
  ArrowRight,
  Edit,
  List,
  Present,
  Medal
} from '@element-plus/icons-vue'

const router = useRouter()

// 统计数据
const totalPoints = ref(1286520)
const earnedPoints = ref(86520)
const usedPoints = ref(42310)

// 表格数据
interface MemberPoints {
  memberId: string
  memberName: string
  phone: string
  level: string
  totalPoints: number
  availablePoints: number
  frozenPoints: number
  lastUpdate: string
}

const memberPointsList = ref<MemberPoints[]>([
  { memberId: 'M001', memberName: '张三', phone: '138****8888', level: '黄金', totalPoints: 52800, availablePoints: 48600, frozenPoints: 4200, lastUpdate: '2026-08-10 14:30:00' },
  { memberId: 'M002', memberName: '李四', phone: '139****6666', level: '白银', totalPoints: 23500, availablePoints: 21200, frozenPoints: 2300, lastUpdate: '2026-08-10 12:15:00' },
  { memberId: 'M003', memberName: '王五', phone: '137****2222', level: '钻石', totalPoints: 128600, availablePoints: 120000, frozenPoints: 8600, lastUpdate: '2026-08-10 10:45:00' },
  { memberId: 'M004', memberName: '赵六', phone: '136****3333', level: '黄金', totalPoints: 45200, availablePoints: 42100, frozenPoints: 3100, lastUpdate: '2026-08-09 16:20:00' },
  { memberId: 'M005', memberName: '孙七', phone: '135****5555', level: '普通', totalPoints: 8600, availablePoints: 8200, frozenPoints: 400, lastUpdate: '2026-08-09 09:10:00' },
  { memberId: 'M006', memberName: '周八', phone: '134****7777', level: '白银', totalPoints: 18900, availablePoints: 17600, frozenPoints: 1300, lastUpdate: '2026-08-08 18:30:00' },
  { memberId: 'M007', memberName: '吴九', phone: '133****9999', level: '黄金', totalPoints: 62300, availablePoints: 58900, frozenPoints: 3400, lastUpdate: '2026-08-08 14:50:00' },
  { memberId: 'M008', memberName: '郑十', phone: '132****1111', level: '钻石', totalPoints: 256800, availablePoints: 248000, frozenPoints: 8800, lastUpdate: '2026-08-07 20:00:00' },
])

const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(8)

const getLevelTagType = (level: string) => {
  const map: Record<string, string> = {
    '钻石': 'danger',
    '黄金': 'warning',
    '白银': 'info',
    '普通': ''
  }
  return map[level] || ''
}

const goToIntegralList = () => {
  router.push('/customer/integral-list')
}

const viewMemberPoints = (row: MemberPoints) => {
  router.push({
    path: '/customer/integral-list',
    query: { memberId: row.memberId }
  })
}

const handleSizeChange = (val: number) => {
  pageSize.value = val
}

const handleCurrentChange = (val: number) => {
  currentPage.value = val
}

onMounted(() => {
  // 初始化数据加载
})
</script>

<style scoped>
.points-overview {
  padding: 20px;
}

.page-header {
  margin-bottom: 20px;
}

.page-header h2 {
  margin: 0;
  color: #303133;
  font-size: 20px;
}

.stat-card {
  cursor: pointer;
  transition: all 0.3s;
  margin-bottom: 20px;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.stat-content {
  display: flex;
  align-items: center;
  padding: 10px 0;
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  margin-right: 16px;
}

.total-icon {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.earned-icon {
  background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
}

.used-icon {
  background: linear-gradient(135deg, #eb3349 0%, #f45c43 100%);
}

.stat-info {
  flex: 1;
}

.stat-value {
  font-size: 28px;
  font-weight: bold;
  color: #303133;
  line-height: 1.2;
}

.stat-label {
  font-size: 14px;
  color: #909399;
  margin-top: 4px;
}

.stat-arrow {
  color: #c0c4cc;
  font-size: 20px;
}

.stat-card.stat-total:hover .stat-arrow {
  color: #667eea;
}

.detail-card {
  margin-bottom: 20px;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.detail-header h3 {
  margin: 0;
  color: #303133;
}

.points-value {
  color: #667eea;
  font-weight: bold;
  cursor: pointer;
  text-decoration: underline;
}

.points-value:hover {
  color: #764ba2;
}

.available-value {
  color: #67c23a;
  font-weight: bold;
}

.frozen-value {
  color: #e6a23c;
  font-weight: bold;
}

.pagination-wrapper {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}

.quick-card {
  margin-bottom: 20px;
}

.quick-card h3 {
  margin: 0 0 16px 0;
  color: #303133;
}

.quick-btn {
  width: 100%;
  height: 50px;
  font-size: 14px;
}
</style>
