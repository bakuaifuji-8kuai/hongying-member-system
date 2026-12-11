<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="操作人">
          <el-input v-model="filterForm.operator" placeholder="请输入操作人" clearable style="width: 150px" />
        </el-form-item>
        <el-form-item label="模块">
          <el-select v-model="filterForm.module" placeholder="请选择模块" clearable style="width: 160px">
            <el-option label="会员管理" value="会员管理" />
            <el-option label="订单管理" value="订单管理" />
            <el-option label="商品管理" value="商品管理" />
            <el-option label="系统设置" value="系统设置" />
          </el-select>
        </el-form-item>
        <el-form-item label="操作类型">
          <el-select v-model="filterForm.type" placeholder="请选择操作类型" clearable style="width: 150px">
            <el-option label="新增" value="新增" />
            <el-option label="编辑" value="编辑" />
            <el-option label="删除" value="删除" />
            <el-option label="导出" value="导出" />
            <el-option label="登录" value="登录" />
          </el-select>
        </el-form-item>
        <el-form-item label="日期">
          <el-date-picker v-model="filterForm.date" type="date" placeholder="请选择日期" value-format="YYYY-MM-DD" style="width: 180px" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">
            <el-icon><component :is="'Search'" /></el-icon>筛选
          </el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="table-container">
      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="time" label="操作时间" width="170" />
        <el-table-column prop="operator" label="操作人" width="110" />
        <el-table-column prop="module" label="模块" width="120" />
        <el-table-column prop="type" label="操作类型" width="100" />
        <el-table-column prop="content" label="操作内容" min-width="240" />
        <el-table-column prop="ip" label="IP地址" width="140" />
        <el-table-column prop="result" label="操作结果" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.result === '成功' ? 'success' : 'danger'" size="small">{{ row.result }}</el-tag>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'

interface LogItem {
  id: number
  time: string
  operator: string
  module: string
  type: string
  content: string
  ip: string
  result: string
}

const filterForm = reactive({ operator: '', module: '', type: '', date: '' })

const tableData = ref<LogItem[]>([
  { id: 1, time: '2026-07-24 10:30:00', operator: '王晓明', module: '会员管理', type: '新增', content: '新增会员：林小红', ip: '192.168.1.101', result: '成功' },
  { id: 2, time: '2026-07-24 10:25:18', operator: '李红梅', module: '订单管理', type: '编辑', content: '修改订单 ORD20260724001 状态为已支付', ip: '192.168.1.102', result: '成功' },
  { id: 3, time: '2026-07-24 10:20:05', operator: '张建国', module: '商品管理', type: '删除', content: '删除商品 SKU100023', ip: '192.168.1.103', result: '成功' },
  { id: 4, time: '2026-07-24 09:55:42', operator: '刘丽萍', module: '系统设置', type: '编辑', content: '修改微信快速积分配置', ip: '192.168.1.104', result: '成功' },
  { id: 5, time: '2026-07-24 09:40:11', operator: '陈志强', module: '会员管理', type: '导出', content: '导出会员列表', ip: '192.168.1.105', result: '成功' },
  { id: 6, time: '2026-07-24 09:30:00', operator: '赵敏', module: '系统设置', type: '登录', content: '用户登录系统', ip: '192.168.1.106', result: '成功' },
  { id: 7, time: '2026-07-23 18:20:33', operator: '周建华', module: '订单管理', type: '新增', content: '创建售后单 AS20260723001', ip: '192.168.1.107', result: '成功' },
  { id: 8, time: '2026-07-23 17:45:09', operator: '吴美玲', module: '商品管理', type: '编辑', content: '修改商品库存：SKU100015', ip: '192.168.1.108', result: '失败' },
  { id: 9, time: '2026-07-23 16:30:22', operator: '郑文斌', module: '会员管理', type: '编辑', content: '调整会员积分：+100', ip: '192.168.1.109', result: '成功' },
  { id: 10, time: '2026-07-23 15:55:47', operator: '孙丽', module: '系统设置', type: '删除', content: '删除角色：客服主管', ip: '192.168.1.110', result: '成功' },
  { id: 11, time: '2026-07-23 14:20:15', operator: '王晓明', module: '商品管理', type: '新增', content: '新增商品：夏季T恤', ip: '192.168.1.101', result: '成功' },
  { id: 12, time: '2026-07-23 13:40:00', operator: '李红梅', module: '订单管理', type: '导出', content: '导出订单报表', ip: '192.168.1.102', result: '成功' },
  { id: 13, time: '2026-07-23 11:10:08', operator: '张建国', module: '会员管理', type: '登录', content: '用户登录系统', ip: '192.168.1.103', result: '成功' },
  { id: 14, time: '2026-07-23 10:25:30', operator: '刘丽萍', module: '系统设置', type: '编辑', content: '修改开票规则', ip: '192.168.1.104', result: '成功' },
  { id: 15, time: '2026-07-23 09:00:00', operator: '陈志强', module: '会员管理', type: '删除', content: '删除会员：test_user', ip: '192.168.1.105', result: '失败' },
])

const filteredData = computed(() => {
  let list = tableData.value
  if (filterForm.operator) list = list.filter(i => i.operator.includes(filterForm.operator))
  if (filterForm.module) list = list.filter(i => i.module === filterForm.module)
  if (filterForm.type) list = list.filter(i => i.type === filterForm.type)
  if (filterForm.date) list = list.filter(i => i.time.startsWith(filterForm.date))
  return list
})

function handleSearch() { ElMessage.success('筛选成功') }
function handleReset() { filterForm.operator = ''; filterForm.module = ''; filterForm.type = ''; filterForm.date = '' }
</script>
