<template>
  <div class="page-container">
    <div class="table-container">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="定义配置" name="config">
          <el-form :model="defForm" label-width="220px">
            <el-divider content-position="left">新会员</el-divider>
            <el-form-item label="注册后多少天内为新会员">
              <el-input v-model="defForm.newMemberDays" style="width: 200px">
                <template #append>天</template>
              </el-input>
            </el-form-item>

            <el-divider content-position="left">购百活跃会员</el-divider>
            <el-form-item label="多少天内消费次数">
              <el-input v-model="defForm.activeDays" style="width: 200px">
                <template #append>天内</template>
              </el-input>
            </el-form-item>
            <el-form-item label="消费次数大于等于">
              <el-input v-model="defForm.activeTimes" style="width: 200px">
                <template #append>次</template>
              </el-input>
            </el-form-item>

            <el-divider content-position="left">购百沉睡会员</el-divider>
            <el-form-item label="多少天未消费">
              <el-input v-model="defForm.sleepDays" style="width: 200px">
                <template #append>天</template>
              </el-input>
            </el-form-item>

            <el-divider content-position="left">购百流失会员</el-divider>
            <el-form-item label="多少天未消费">
              <el-input v-model="defForm.lossDays" style="width: 200px">
                <template #append>天未消费</template>
              </el-input>
            </el-form-item>
            <el-form-item label="且多少天内无浏览">
              <el-input v-model="defForm.lossViewDays" style="width: 200px">
                <template #append>天内无浏览</template>
              </el-input>
            </el-form-item>

            <el-form-item>
              <el-button type="primary" @click="handleSave">保存配置</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <el-tab-pane label="操作记录" name="logs">
          <el-table :data="logData" border stripe style="width: 100%">
            <el-table-column type="index" label="序号" width="60" align="center" />
            <el-table-column prop="operateTime" label="操作时间" width="180" />
            <el-table-column prop="operator" label="操作人" width="120" />
            <el-table-column prop="module" label="配置模块" width="160" />
            <el-table-column prop="content" label="修改内容" min-width="280" />
            <el-table-column prop="ip" label="IP地址" width="140" />
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

const activeTab = ref('config')

const defForm = reactive({
  newMemberDays: '30',
  activeDays: '90',
  activeTimes: '3',
  sleepDays: '90',
  lossDays: '180',
  lossViewDays: '60',
})

const logData = ref([
  { operateTime: '2026-07-23 10:25:30', operator: '张伟', module: '新会员定义', content: '将新会员周期从 15天 修改为 30天', ip: '192.168.1.10' },
  { operateTime: '2026-07-22 15:18:45', operator: '李娜', module: '沉睡会员定义', content: '将沉睡会员阈值从 60天 修改为 90天', ip: '192.168.1.12' },
  { operateTime: '2026-07-20 14:25:18', operator: '王芳', module: '活跃会员定义', content: '将活跃会员判定从 60天2次 修改为 90天3次', ip: '192.168.1.15' },
  { operateTime: '2026-07-18 09:30:12', operator: '刘强', module: '流失会员定义', content: '将流失会员天数从 120天 修改为 180天', ip: '192.168.1.18' },
  { operateTime: '2026-07-15 16:45:18', operator: '陈静', module: '新会员定义', content: '初始配置：新会员周期 15天', ip: '192.168.1.20' },
  { operateTime: '2026-07-10 11:30:22', operator: '张伟', module: '活跃会员定义', content: '初始配置：活跃会员 60天2次', ip: '192.168.1.10' },
])

function handleSave() {
  ElMessage.success('会员定义配置已保存')
}

function handleReset() {
  ElMessage.info('已重置为上次保存的配置')
}
</script>
