<template>
  <div class="page-container">
    <div class="table-container">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="会员注销" name="cancel">
          <div class="filter-bar" style="margin-bottom: 12px">
            <el-form :inline="true" :model="searchForm">
              <el-form-item label="会员卡号">
                <el-input v-model="searchForm.cardNo" placeholder="请输入会员卡号" clearable style="width: 200px" />
              </el-form-item>
              <el-form-item label="手机号">
                <el-input v-model="searchForm.phone" placeholder="请输入手机号" clearable style="width: 200px" />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="handleSearch">搜索</el-button>
                <el-button @click="handleReset">重置</el-button>
              </el-form-item>
            </el-form>
          </div>

          <el-empty v-if="!searched" description="请先搜索要注销的会员" />

          <template v-else>
            <el-card shadow="never" style="margin-bottom: 16px">
              <template #header><span>会员信息</span></template>
              <el-descriptions :column="3" border>
                <el-descriptions-item label="会员卡号">{{ memberInfo.cardNo }}</el-descriptions-item>
                <el-descriptions-item label="会员姓名">{{ memberInfo.name }}</el-descriptions-item>
                <el-descriptions-item label="手机号">{{ memberInfo.phone }}</el-descriptions-item>
                <el-descriptions-item label="会员等级">
                  <el-tag type="warning">{{ memberInfo.level }}</el-tag>
                </el-descriptions-item>
                <el-descriptions-item label="可用积分">{{ memberInfo.integral }}</el-descriptions-item>
                <el-descriptions-item label="注册时间">{{ memberInfo.registerTime }}</el-descriptions-item>
                <el-descriptions-item label="账户余额">{{ memberInfo.balance }}</el-descriptions-item>
                <el-descriptions-item label="未使用优惠券">{{ memberInfo.coupons }}</el-descriptions-item>
                <el-descriptions-item label="累计消费">{{ memberInfo.totalAmount }}</el-descriptions-item>
              </el-descriptions>
            </el-card>

            <el-card shadow="never">
              <template #header><span>注销操作</span></template>
              <el-alert title="注销后会员账户将无法恢复，请谨慎操作" type="warning" :closable="false" show-icon style="margin-bottom: 16px" />
              <el-form :model="cancelForm" label-width="120px">
                <el-form-item label="注销原因">
                  <el-select v-model="cancelForm.reason" placeholder="请选择注销原因" style="width: 320px">
                    <el-option label="会员主动申请" value="会员主动申请" />
                    <el-option label="重复账户注销" value="重复账户注销" />
                    <el-option label="违规账户注销" value="违规账户注销" />
                    <el-option label="长期未活跃注销" value="长期未活跃注销" />
                    <el-option label="其他" value="其他" />
                  </el-select>
                </el-form-item>
                <el-form-item label="积分处理">
                  <el-radio-group v-model="cancelForm.integralHandle">
                    <el-radio value="clear">直接清零</el-radio>
                    <el-radio value="transfer">转移到指定账户</el-radio>
                    <el-radio value="keep">保留30天</el-radio>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="备注说明">
                  <el-input v-model="cancelForm.remark" type="textarea" :rows="3" placeholder="请输入注销备注说明" />
                </el-form-item>
                <el-form-item>
                  <el-button type="danger" @click="handleCancel">确认注销</el-button>
                  <el-button @click="handleReset">重置</el-button>
                </el-form-item>
              </el-form>
            </el-card>
          </template>
        </el-tab-pane>

        <el-tab-pane label="操作记录" name="logs">
          <el-table :data="logData" border stripe style="width: 100%">
            <el-table-column type="index" label="序号" width="60" align="center" />
            <el-table-column prop="operateTime" label="操作时间" width="180" />
            <el-table-column prop="operator" label="操作人" width="120" />
            <el-table-column prop="cardNo" label="会员卡号" width="140" />
            <el-table-column prop="memberName" label="会员姓名" width="120" />
            <el-table-column prop="reason" label="注销原因" min-width="160" />
            <el-table-column prop="integralHandle" label="积分处理" width="160" />
            <el-table-column prop="status" label="状态" width="100" align="center">
              <template #default="{ row }">
                <el-tag :type="row.status === '已注销' ? 'danger' : 'warning'">{{ row.status }}</el-tag>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const activeTab = ref('cancel')
const searched = ref(false)

const searchForm = reactive({ cardNo: '', phone: '' })

const memberInfo = reactive({
  cardNo: 'TH00004',
  name: '王晓明',
  phone: '13900139004',
  level: '普通会员',
  integral: '120',
  registerTime: '2026-05-20 10:00:00',
  balance: '¥0.00',
  coupons: 0,
  totalAmount: '¥358.00',
})

const cancelForm = reactive({
  reason: '',
  integralHandle: 'clear',
  remark: '',
})

const logData = ref([
  { operateTime: '2026-07-23 10:25:30', operator: '张伟', cardNo: 'TH00012', memberName: '何丽', reason: '会员主动申请', integralHandle: '直接清零', status: '已注销' },
  { operateTime: '2026-07-22 15:18:45', operator: '李娜', cardNo: 'TH00015', memberName: '罗强', reason: '重复账户注销', integralHandle: '转移到指定账户', status: '已注销' },
  { operateTime: '2026-07-20 14:25:18', operator: '王芳', cardNo: 'TH00018', memberName: '李伟', reason: '违规账户注销', integralHandle: '直接清零', status: '已注销' },
  { operateTime: '2026-07-18 09:30:12', operator: '刘强', cardNo: 'TH00021', memberName: '孙美', reason: '长期未活跃注销', integralHandle: '保留30天', status: '处理中' },
  { operateTime: '2026-07-15 16:45:18', operator: '陈静', cardNo: 'TH00025', memberName: '陈勇', reason: '会员主动申请', integralHandle: '直接清零', status: '已注销' },
])

function handleSearch() {
  if (!searchForm.cardNo && !searchForm.phone) {
    ElMessage.warning('请输入会员卡号或手机号')
    return
  }
  searched.value = true
  ElMessage.success('查询成功')
}

function handleReset() {
  searchForm.cardNo = ''
  searchForm.phone = ''
  searched.value = false
  cancelForm.reason = ''
  cancelForm.integralHandle = 'clear'
  cancelForm.remark = ''
}

function handleCancel() {
  if (!cancelForm.reason) {
    ElMessage.warning('请选择注销原因')
    return
  }
  ElMessageBox.confirm(`确认注销会员【${memberInfo.name}】吗？注销后无法恢复`, '注销确认', { type: 'warning' })
    .then(() => {
      ElMessage.success('会员注销成功')
      handleReset()
    })
    .catch(() => {})
}
</script>
