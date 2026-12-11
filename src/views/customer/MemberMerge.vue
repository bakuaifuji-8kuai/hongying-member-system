<template>
  <div class="page-container">
    <div class="table-container">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="会员合并" name="merge">
          <el-row :gutter="16">
            <el-col :span="12">
              <el-card shadow="never">
                <template #header>
                  <span>合并会员（主）</span>
                  <el-tag type="success" style="margin-left: 8px">保留</el-tag>
                </template>
                <el-form :inline="true" :model="mainSearch">
                  <el-form-item label="卡号/手机号">
                    <el-input v-model="mainSearch.keyword" placeholder="会员卡号或手机号" clearable style="width: 200px" />
                  </el-form-item>
                  <el-form-item>
                    <el-button type="primary" @click="searchMain">搜索</el-button>
                  </el-form-item>
                </el-form>
                <el-empty v-if="!mainMember" description="请搜索合并主会员" :image-size="80" />
                <el-descriptions v-else :column="1" border>
                  <el-descriptions-item label="会员卡号">{{ mainMember.cardNo }}</el-descriptions-item>
                  <el-descriptions-item label="会员姓名">{{ mainMember.name }}</el-descriptions-item>
                  <el-descriptions-item label="手机号">{{ mainMember.phone }}</el-descriptions-item>
                  <el-descriptions-item label="会员等级">
                    <el-tag type="warning">{{ mainMember.level }}</el-tag>
                  </el-descriptions-item>
                  <el-descriptions-item label="累计积分">{{ mainMember.integral }}</el-descriptions-item>
                  <el-descriptions-item label="账户余额">{{ mainMember.balance }}</el-descriptions-item>
                  <el-descriptions-item label="注册时间">{{ mainMember.registerTime }}</el-descriptions-item>
                </el-descriptions>
              </el-card>
            </el-col>

            <el-col :span="12">
              <el-card shadow="never">
                <template #header>
                  <span>被合并会员（从）</span>
                  <el-tag type="danger" style="margin-left: 8px">注销</el-tag>
                </template>
                <el-form :inline="true" :model="slaveSearch">
                  <el-form-item label="卡号/手机号">
                    <el-input v-model="slaveSearch.keyword" placeholder="会员卡号或手机号" clearable style="width: 200px" />
                  </el-form-item>
                  <el-form-item>
                    <el-button type="primary" @click="searchSlave">搜索</el-button>
                  </el-form-item>
                </el-form>
                <el-empty v-if="!slaveMember" description="请搜索被合并从会员" :image-size="80" />
                <el-descriptions v-else :column="1" border>
                  <el-descriptions-item label="会员卡号">{{ slaveMember.cardNo }}</el-descriptions-item>
                  <el-descriptions-item label="会员姓名">{{ slaveMember.name }}</el-descriptions-item>
                  <el-descriptions-item label="手机号">{{ slaveMember.phone }}</el-descriptions-item>
                  <el-descriptions-item label="会员等级">
                    <el-tag type="info">{{ slaveMember.level }}</el-tag>
                  </el-descriptions-item>
                  <el-descriptions-item label="累计积分">{{ slaveMember.integral }}</el-descriptions-item>
                  <el-descriptions-item label="账户余额">{{ slaveMember.balance }}</el-descriptions-item>
                  <el-descriptions-item label="注册时间">{{ slaveMember.registerTime }}</el-descriptions-item>
                </el-descriptions>
              </el-card>
            </el-col>
          </el-row>

          <el-alert v-if="mainMember && slaveMember" type="warning" :closable="false" show-icon style="margin-top: 16px"
            title="合并后，从会员的积分/余额/优惠券将转移到主会员，从会员账户将被注销且不可恢复" />

          <div style="margin-top: 16px; text-align: center">
            <el-button type="primary" :disabled="!mainMember || !slaveMember" @click="handleMerge">执行合并</el-button>
            <el-button @click="handleReset">重置</el-button>
          </div>
        </el-tab-pane>

        <el-tab-pane label="操作记录" name="logs">
          <el-table :data="logData" border stripe style="width: 100%">
            <el-table-column type="index" label="序号" width="60" align="center" />
            <el-table-column prop="operateTime" label="操作时间" width="180" />
            <el-table-column prop="operator" label="操作人" width="120" />
            <el-table-column prop="mainCardNo" label="主会员卡号" width="140" />
            <el-table-column prop="mainName" label="主会员姓名" width="120" />
            <el-table-column prop="slaveCardNo" label="从会员卡号" width="140" />
            <el-table-column prop="slaveName" label="从会员姓名" width="120" />
            <el-table-column prop="integralTransferred" label="迁移积分" width="120" align="center" />
            <el-table-column prop="remark" label="备注" min-width="180" />
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const activeTab = ref('merge')

const mainSearch = reactive({ keyword: '' })
const slaveSearch = reactive({ keyword: '' })

interface MemberInfo {
  cardNo: string
  name: string
  phone: string
  level: string
  integral: string
  balance: string
  registerTime: string
}

const mainMember = ref<MemberInfo | null>(null)
const slaveMember = ref<MemberInfo | null>(null)

const logData = ref([
  { operateTime: '2026-07-23 10:25:30', operator: '张伟', mainCardNo: 'TH00001', mainName: '林小红', slaveCardNo: 'TH00101', slaveName: '林小红(微信)', integralTransferred: '320', remark: '微信账户合并到主账户' },
  { operateTime: '2026-07-22 15:18:45', operator: '李娜', mainCardNo: 'TH00005', mainName: '赵敏', slaveCardNo: 'TH00105', slaveName: '赵敏(支付宝)', integralTransferred: '180', remark: '支付宝账户合并到主账户' },
  { operateTime: '2026-07-20 14:25:18', operator: '王芳', mainCardNo: 'TH00010', mainName: '冯刚', slaveCardNo: 'TH00110', slaveName: '冯刚(老账户)', integralTransferred: '860', remark: '老账户合并到新账户' },
  { operateTime: '2026-07-18 09:30:12', operator: '刘强', mainCardNo: 'TH00003', mainName: '黄丽萍', slaveCardNo: 'TH00103', slaveName: '黄丽', integralTransferred: '50', remark: '同人不同名账户合并' },
  { operateTime: '2026-07-15 16:45:18', operator: '陈静', mainCardNo: 'TH00008', mainName: '郑文斌', slaveCardNo: 'TH00108', slaveName: '郑文斌(微信)', integralTransferred: '120', remark: '微信账户合并到主账户' },
])

function searchMain() {
  if (!mainSearch.keyword) {
    ElMessage.warning('请输入会员卡号或手机号')
    return
  }
  mainMember.value = {
    cardNo: 'TH00001', name: '林小红', phone: '13900139001', level: '金卡会员',
    integral: '3,580', balance: '¥258.00', registerTime: '2024-03-15 10:20:00',
  }
  ElMessage.success('找到主会员')
}

function searchSlave() {
  if (!slaveSearch.keyword) {
    ElMessage.warning('请输入会员卡号或手机号')
    return
  }
  slaveMember.value = {
    cardNo: 'TH00101', name: '林小红(微信)', phone: '13900139001', level: '普通会员',
    integral: '320', balance: '¥0.00', registerTime: '2025-08-20 09:15:00',
  }
  ElMessage.success('找到从会员')
}

function handleReset() {
  mainSearch.keyword = ''
  slaveSearch.keyword = ''
  mainMember.value = null
  slaveMember.value = null
}

function handleMerge() {
  ElMessageBox.confirm('确认执行会员合并操作？合并后从会员账户将被注销且不可恢复', '合并确认', { type: 'warning' })
    .then(() => {
      ElMessage.success('会员合并成功')
      handleReset()
    })
    .catch(() => {})
}
</script>
