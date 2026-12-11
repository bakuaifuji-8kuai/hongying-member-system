<template>
  <div class="page-container">
    <div class="table-container">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="积分规则" name="rule">
          <el-form :model="ruleForm" label-width="160px">
            <el-form-item label="消费积分比例">
              <el-input v-model="ruleForm.ratio" style="width: 200px">
                <template #prepend>1元 =</template>
                <template #append>积分</template>
              </el-input>
            </el-form-item>
            <el-form-item label="积分取整规则">
              <el-radio-group v-model="ruleForm.rounding">
                <el-radio value="floor">向下取整</el-radio>
                <el-radio value="round">四舍五入</el-radio>
                <el-radio value="ceil">向上取整</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-divider content-position="left">品类积分规则</el-divider>
            <el-table :data="categoryRules" border stripe style="width: 100%; margin-bottom: 16px">
              <el-table-column type="index" label="序号" width="60" align="center" />
              <el-table-column prop="category" label="品类名称" width="160" />
              <el-table-column prop="multiple" label="积分倍数" width="120" align="center" />
              <el-table-column prop="remark" label="说明" />
            </el-table>
            <el-divider content-position="left">店铺积分规则</el-divider>
            <el-table :data="storeRules" border stripe style="width: 100%; margin-bottom: 16px">
              <el-table-column type="index" label="序号" width="60" align="center" />
              <el-table-column prop="store" label="店铺名称" width="200" />
              <el-table-column prop="multiple" label="积分倍数" width="120" align="center" />
              <el-table-column prop="remark" label="说明" />
            </el-table>
          </el-form>
        </el-tab-pane>

        <el-tab-pane label="积分抵现规则" name="cash">
          <el-form :model="cashForm" label-width="160px">
            <el-form-item label="抵现比例">
              <el-input v-model="cashForm.ratio" style="width: 200px">
                <template #prepend>1积分 =</template>
                <template #append>元</template>
              </el-input>
            </el-form-item>
            <el-form-item label="最低抵现金额">
              <el-input v-model="cashForm.minAmount" style="width: 200px">
                <template #append>元</template>
              </el-input>
            </el-form-item>
            <el-form-item label="最大抵现比例">
              <el-input v-model="cashForm.maxPercent" style="width: 200px">
                <template #append>%</template>
              </el-input>
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <el-tab-pane label="积分有效期" name="validity">
          <el-form :model="validityForm" label-width="160px">
            <el-form-item label="有效期类型">
              <el-radio-group v-model="validityForm.type">
                <el-radio value="permanent">永久有效</el-radio>
                <el-radio value="yearly">年度清零</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item v-if="validityForm.type === 'yearly'" label="清零时间">
              <el-date-picker v-model="validityForm.clearDate" type="date" placeholder="请选择清零日期" value-format="YYYY-MM-DD" style="width: 200px" />
            </el-form-item>
            <el-form-item v-if="validityForm.type === 'yearly'" label="清零范围">
              <el-checkbox-group v-model="validityForm.clearScope">
                <el-checkbox value="lastYear">上一年度获取的积分</el-checkbox>
                <el-checkbox value="unused">未使用的积分</el-checkbox>
              </el-checkbox-group>
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <el-tab-pane label="退货积分收回政策" name="return">
          <el-form :model="returnForm" label-width="160px">
            <el-form-item label="收回规则">
              <el-radio-group v-model="returnForm.rule">
                <el-radio value="all">全额收回</el-radio>
                <el-radio value="part">按退货金额比例收回</el-radio>
                <el-radio value="none">不收回</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item v-if="returnForm.rule === 'part'" label="收回比例">
              <el-input v-model="returnForm.percent" style="width: 200px">
                <template #append>%</template>
              </el-input>
            </el-form-item>
            <el-form-item label="备注">
              <el-input v-model="returnForm.remark" type="textarea" :rows="3" placeholder="请输入说明" />
            </el-form-item>
          </el-form>
        </el-tab-pane>
      </el-tabs>

      <div style="margin-top: 16px; text-align: center">
        <el-button type="primary" @click="handleSave">保存配置</el-button>
        <el-button @click="handleReset">重置</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

const activeTab = ref('rule')

const ruleForm = reactive({
  ratio: '1',
  rounding: 'round',
})

const cashForm = reactive({
  ratio: '0.01',
  minAmount: '10',
  maxPercent: '30',
})

const validityForm = reactive({
  type: 'yearly',
  clearDate: '2026-12-31',
  clearScope: ['lastYear'],
})

const returnForm = reactive({
  rule: 'all',
  percent: '100',
  remark: '退货时按照实际退货金额对应的积分全额收回',
})

const categoryRules = ref([
  { category: '日用百货', multiple: '1倍', remark: '基础积分' },
  { category: '服装服饰', multiple: '2倍', remark: '服装品类双倍积分' },
  { category: '美妆护肤', multiple: '3倍', remark: '美妆品类三倍积分' },
  { category: '食品生鲜', multiple: '1倍', remark: '基础积分' },
  { category: '家电数码', multiple: '0.5倍', remark: '家电数码半倍积分' },
])

const storeRules = ref([
  { store: '洋湖水街-瑞幸咖啡', multiple: '1倍', remark: '基础积分' },
  { store: '洋湖水街-麦当劳', multiple: '1.5倍', remark: '新店开业1.5倍积分' },
  { store: '洋湖水街-罗森', multiple: '1倍', remark: '基础积分' },
  { store: '天心阁古玩城-永和大王', multiple: '2倍', remark: '超市双倍积分' },
])

function handleSave() {
  ElMessage.success('积分规则配置已保存')
}

function handleReset() {
  ElMessage.info('已重置为上次保存的配置')
}
</script>
