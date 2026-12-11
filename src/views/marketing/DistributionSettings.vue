<template>
  <div class="page-container">
    <div class="table-container">
      <el-form :model="form" label-width="160px">
        <el-divider content-position="left">基础规则</el-divider>
        <el-form-item label="分销层级">
          <el-radio-group v-model="form.level">
            <el-radio :value="1">1级</el-radio>
            <el-radio :value="2">2级</el-radio>
            <el-radio :value="3">3级</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="佣金计算方式">
          <el-radio-group v-model="form.calcType">
            <el-radio value="fixed">固定比例</el-radio>
            <el-radio value="ladder">阶梯比例</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="结算周期">
          <el-select v-model="form.cycle" placeholder="请选择结算周期" style="width: 200px">
            <el-option label="实时结算" value="realtime" />
            <el-option label="T+1" value="t1" />
            <el-option label="周结" value="week" />
            <el-option label="月结" value="month" />
          </el-select>
        </el-form-item>
        <el-form-item label="提现门槛">
          <el-input v-model="form.minWithdraw" style="width: 200px">
            <template #append>元</template>
          </el-input>
        </el-form-item>
        <el-form-item label="自动审核">
          <el-switch v-model="form.autoAudit" />
          <span style="margin-left: 12px; color: #909399; font-size: 13px">开启后提现申请将自动通过审核</span>
        </el-form-item>

        <el-divider content-position="left">佣金比例配置</el-divider>
        <el-table :data="commissionRules" border stripe style="width: 100%; margin-bottom: 16px">
          <el-table-column type="index" label="序号" width="60" align="center" />
          <el-table-column prop="level" label="分销层级" width="140" align="center">
            <template #default="{ row }">
              <el-tag size="small">第{{ row.level }}级</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="name" label="层级名称" width="160" />
          <el-table-column label="佣金比例" width="200">
            <template #default="{ row }">
              <el-input v-model="row.rate" style="width: 140px">
                <template #append>%</template>
              </el-input>
            </template>
          </el-table-column>
          <el-table-column prop="desc" label="说明" />
        </el-table>

        <el-divider content-position="left">阶梯佣金配置（按月累计销售额）</el-divider>
        <el-table :data="ladderRules" border stripe style="width: 100%; margin-bottom: 16px">
          <el-table-column type="index" label="序号" width="60" align="center" />
          <el-table-column label="销售额区间(元)" min-width="220">
            <template #default="{ row }">
              <el-input v-model="row.min" style="width: 90px" /> ~
              <el-input v-model="row.max" style="width: 90px" />
            </template>
          </el-table-column>
          <el-table-column label="一级佣金比例" width="180">
            <template #default="{ row }">
              <el-input v-model="row.rate1" style="width: 120px">
                <template #append>%</template>
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="二级佣金比例" width="180">
            <template #default="{ row }">
              <el-input v-model="row.rate2" style="width: 120px">
                <template #append>%</template>
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="三级佣金比例" width="180">
            <template #default="{ row }">
              <el-input v-model="row.rate3" style="width: 120px">
                <template #append>%</template>
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="100" align="center">
            <template #default="{ $index }">
              <el-button type="danger" link size="small" @click="handleDeleteLadder($index)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-button type="primary" plain @click="handleAddLadder">
          <el-icon><component :is="'Plus'" /></el-icon>添加阶梯
        </el-button>
      </el-form>

      <div style="margin-top: 24px; text-align: center">
        <el-button type="primary" @click="handleSave">保存配置</el-button>
        <el-button @click="handleReset">重置</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

const form = reactive({
  level: 3,
  calcType: 'ladder',
  cycle: 'month',
  minWithdraw: '100',
  autoAudit: false,
})

const commissionRules = ref([
  { level: 1, name: '直接推荐', rate: '10', desc: '直接推荐下单可获得的佣金比例' },
  { level: 2, name: '间接推荐', rate: '5', desc: '二级分销员推荐下单可获得的佣金比例' },
  { level: 3, name: '三级推荐', rate: '2', desc: '三级分销员推荐下单可获得的佣金比例' },
])

const ladderRules = ref([
  { min: '0', max: '5000', rate1: '8', rate2: '4', rate3: '1' },
  { min: '5000', max: '20000', rate1: '10', rate2: '5', rate3: '2' },
  { min: '20000', max: '50000', rate1: '12', rate2: '6', rate3: '3' },
  { min: '50000', max: '100000', rate1: '15', rate2: '8', rate3: '4' },
])

function handleAddLadder() {
  ladderRules.value.push({ min: '', max: '', rate1: '', rate2: '', rate3: '' })
}
function handleDeleteLadder(index: number) {
  ladderRules.value.splice(index, 1)
}
function handleSave() {
  ElMessage.success('分销配置已保存')
}
function handleReset() {
  ElMessage.info('已重置为上次保存的配置')
}
</script>
