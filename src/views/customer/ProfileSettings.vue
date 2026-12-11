<template>
  <div class="page-container">
    <div class="table-container">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="会员资料修改" name="profile">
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

          <el-empty v-if="!searched" description="请先搜索要修改资料的会员" />

          <el-card v-else shadow="never">
            <template #header><span>会员资料编辑</span></template>
            <el-form :model="profileForm" label-width="120px" style="max-width: 720px">
              <el-form-item label="会员卡号">
                <el-input v-model="profileForm.cardNo" disabled />
              </el-form-item>
              <el-form-item label="姓名">
                <el-input v-model="profileForm.name" placeholder="请输入姓名" />
              </el-form-item>
              <el-form-item label="性别">
                <el-radio-group v-model="profileForm.gender">
                  <el-radio value="male">男</el-radio>
                  <el-radio value="female">女</el-radio>
                </el-radio-group>
              </el-form-item>
              <el-form-item label="生日">
                <el-date-picker v-model="profileForm.birthday" type="date" placeholder="请选择生日" value-format="YYYY-MM-DD" style="width: 200px" />
              </el-form-item>
              <el-form-item label="手机号">
                <el-input v-model="profileForm.phone" placeholder="请输入手机号" />
              </el-form-item>
              <el-form-item label="邮箱">
                <el-input v-model="profileForm.email" placeholder="请输入邮箱" />
              </el-form-item>
              <el-form-item label="地址">
                <el-input v-model="profileForm.address" type="textarea" :rows="2" placeholder="请输入地址" />
              </el-form-item>
              <el-form-item label="会员标签">
                <el-select v-model="profileForm.tags" multiple placeholder="请选择标签" style="width: 100%">
                  <el-option label="高价值" value="高价值" />
                  <el-option label="活跃" value="活跃" />
                  <el-option label="沉睡" value="沉睡" />
                  <el-option label="新会员" value="新会员" />
                  <el-option label="VIP" value="VIP" />
                </el-select>
              </el-form-item>
              <el-form-item label="备注">
                <el-input v-model="profileForm.remark" type="textarea" :rows="3" placeholder="请输入备注" />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="handleSave">保存修改</el-button>
                <el-button @click="handleReset">重置</el-button>
              </el-form-item>
            </el-form>
          </el-card>
        </el-tab-pane>

        <el-tab-pane label="操作记录" name="logs">
          <el-table :data="logData" border stripe style="width: 100%">
            <el-table-column type="index" label="序号" width="60" align="center" />
            <el-table-column prop="operateTime" label="操作时间" width="180" />
            <el-table-column prop="operator" label="操作人" width="120" />
            <el-table-column prop="cardNo" label="会员卡号" width="140" />
            <el-table-column prop="memberName" label="会员姓名" width="120" />
            <el-table-column prop="field" label="修改字段" width="140" />
            <el-table-column prop="before" label="原值" min-width="140" />
            <el-table-column prop="after" label="新值" min-width="140" />
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

const activeTab = ref('profile')
const searched = ref(false)

const searchForm = reactive({ cardNo: '', phone: '' })

const profileForm = reactive({
  cardNo: 'TH00001',
  name: '林小红',
  gender: 'female',
  birthday: '1990-08-15',
  phone: '13900139001',
  email: 'linxiaohong@example.com',
  address: '湖南省长沙市岳麓区科技园路1号',
  tags: ['高价值', '活跃'],
  remark: 'VIP会员，每月稳定消费',
})

const logData = ref([
  { operateTime: '2026-07-23 10:25:30', operator: '张伟', cardNo: 'TH00001', memberName: '林小红', field: '手机号', before: '13900139000', after: '13900139001' },
  { operateTime: '2026-07-22 15:18:45', operator: '李娜', cardNo: 'TH00005', memberName: '赵敏', field: '地址', before: '长沙市岳麓区', after: '长沙市岳麓区科技园路1号' },
  { operateTime: '2026-07-20 14:25:18', operator: '王芳', cardNo: 'TH00008', memberName: '郑文斌', field: '生日', before: '1995-01-01', after: '1995-03-12' },
  { operateTime: '2026-07-18 09:30:12', operator: '刘强', cardNo: 'TH00003', memberName: '黄丽萍', field: '标签', before: '新会员', after: '活跃,新会员' },
  { operateTime: '2026-07-15 16:45:18', operator: '陈静', cardNo: 'TH00010', memberName: '冯刚', field: '邮箱', before: '-', after: 'fenggang@example.com' },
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
}

function handleSave() {
  ElMessage.success('会员资料修改已保存')
}
</script>
