<template>
  <div class="page-container">
    <div class="table-container">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="支付方式配置" name="payment">
          <el-form :model="paymentForm" label-width="160px">
            <el-form-item label="默认结算方式">
              <el-select v-model="paymentForm.defaultPayment" style="width: 200px">
                <el-option label="微信支付" value="wechat" />
                <el-option label="支付宝" value="alipay" />
                <el-option label="银行卡" value="bank" />
                <el-option label="现金" value="cash" />
              </el-select>
            </el-form-item>
            <el-form-item label="支持微信支付">
              <el-switch v-model="paymentForm.wechatEnabled" />
            </el-form-item>
            <el-form-item label="支持支付宝">
              <el-switch v-model="paymentForm.alipayEnabled" />
            </el-form-item>
            <el-form-item label="支持银行卡">
              <el-switch v-model="paymentForm.bankEnabled" />
            </el-form-item>
            <el-form-item label="支持现金">
              <el-switch v-model="paymentForm.cashEnabled" />
            </el-form-item>
            <el-form-item label="支持会员卡支付">
              <el-switch v-model="paymentForm.memberCardEnabled" />
            </el-form-item>
            <el-form-item label="是否允许退货">
              <el-switch v-model="paymentForm.allowRefund" />
            </el-form-item>
            <el-form-item label="退货期限(天)">
              <el-input-number v-model="paymentForm.refundDays" :min="1" :max="90" style="width: 150px" />
            </el-form-item>
            <el-form-item label="是否支持会员积分">
              <el-switch v-model="paymentForm.enablePoints" />
            </el-form-item>
            <el-form-item label="积分抵扣比例">
              <el-input-number v-model="paymentForm.pointsRate" :min="1" :max="100" style="width: 150px" />
              <span style="margin-left: 8px">积分抵1元</span>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleSavePayment">保存配置</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <el-tab-pane label="打印设置" name="print">
          <el-form :model="printForm" label-width="160px">
            <el-form-item label="是否打印小票">
              <el-switch v-model="printForm.printReceipt" />
            </el-form-item>
            <el-form-item label="自动打印小票">
              <el-switch v-model="printForm.autoPrint" />
            </el-form-item>
            <el-form-item label="打印份数">
              <el-input-number v-model="printForm.printCopies" :min="1" :max="10" style="width: 150px" />
              <span style="margin-left: 8px">份</span>
            </el-form-item>
            <el-form-item label="打印延迟(秒)">
              <el-input-number v-model="printForm.printDelay" :min="0" :max="60" style="width: 150px" />
            </el-form-item>
            <el-form-item label="支持蓝牙打印">
              <el-switch v-model="printForm.bluetoothPrint" />
            </el-form-item>
            <el-form-item label="支持网口打印">
              <el-switch v-model="printForm.networkPrint" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleSavePrint">保存配置</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <el-tab-pane label="小票格式" name="receipt">
          <div class="action-bar">
            <el-button type="primary" @click="handleAddReceipt">
              <el-icon><component :is="'Plus'" /></el-icon>添加小票格式
            </el-button>
          </div>
          <el-table :data="receiptData" border stripe style="width: 100%">
            <el-table-column type="index" label="序号" width="60" align="center" />
            <el-table-column prop="name" label="格式名称" min-width="160" />
            <el-table-column prop="code" label="格式编码" width="160" />
            <el-table-column prop="description" label="格式描述" min-width="200" />
            <el-table-column prop="isDefault" label="默认格式" width="100" align="center">
              <template #default="{ row }">
                <el-tag v-if="row.isDefault" type="success" size="small">是</el-tag>
                <el-tag v-else type="info" size="small">否</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="200" align="center" fixed="right">
              <template #default="{ row }">
                <el-button type="primary" link size="small" @click="handleEditReceipt(row as any)">编辑</el-button>
                <el-button v-if="!row.isDefault" type="danger" link size="small" @click="handleDeleteReceipt(row as any)">删除</el-button>
                <el-button v-if="!row.isDefault" type="warning" link size="small" @click="handleSetDefault(row as any)">设为默认</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <el-tab-pane label="适用门店" name="store">
          <el-form :model="storeForm" label-width="160px">
            <ScopePicker :model-value="scopeModel" @change="onScopeChange" />
            <el-form-item>
              <el-button type="primary" @click="handleSaveStore">保存配置</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>
      </el-tabs>
    </div>

    <el-dialog v-model="formVisible" :title="isEdit ? '编辑小票格式' : '添加小票格式'" width="500px">
      <el-form :model="receiptForm" label-width="120px">
        <el-form-item label="* 格式名称" required>
          <el-input v-model="receiptForm.name" placeholder="请输入格式名称" maxlength="50" show-word-limit />
        </el-form-item>
        <el-form-item label="* 格式编码" required>
          <el-input v-model="receiptForm.code" placeholder="请输入格式编码" maxlength="50" show-word-limit />
        </el-form-item>
        <el-form-item label="格式描述">
          <el-input v-model="receiptForm.description" type="textarea" placeholder="请输入格式描述" :rows="3" maxlength="200" show-word-limit />
        </el-form-item>
        <el-form-item label="是否默认">
          <el-switch v-model="receiptForm.isDefault" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="formVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitReceipt">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import ScopePicker from '@/components/business/ScopePicker.vue'

const activeTab = ref('payment')
const formVisible = ref(false)
const isEdit = ref(false)

const paymentForm = reactive({
  defaultPayment: 'wechat',
  wechatEnabled: true,
  alipayEnabled: true,
  bankEnabled: true,
  cashEnabled: true,
  memberCardEnabled: true,
  allowRefund: true,
  refundDays: 7,
  enablePoints: true,
  pointsRate: 100,
})

const printForm = reactive({
  printReceipt: true,
  autoPrint: false,
  printCopies: 1,
  printDelay: 0,
  bluetoothPrint: true,
  networkPrint: true,
})

interface ReceiptItem { name: string; code: string; description: string; isDefault: boolean }
const receiptData = ref<ReceiptItem[]>([
  { name: '标准小票格式', code: 'standard', description: '适用于标准收银场景', isDefault: true },
  { name: '简洁小票格式', code: 'simple', description: '精简版小票，仅显示必要信息', isDefault: false },
  { name: '详细小票格式', code: 'detailed', description: '包含商品明细和会员信息', isDefault: false },
])

const receiptForm = reactive({
  name: '',
  code: '',
  description: '',
  isDefault: false,
})

const storeForm = reactive({
  scope: 'all',
  stores: [] as string[],
  commercialIds: [] as string[],
})

/** ScopePicker 双向绑定对象 */
const scopeModel = reactive({
  businessType: [] as number[],
  commercialIds: [] as string[],
  shopType: '全部店铺' as '全部店铺' | '指定店铺',
  selectedShops: [] as string[],
})
function onScopeChange(val: typeof scopeModel) {
  scopeModel.businessType = val.businessType
  scopeModel.commercialIds = val.commercialIds
  scopeModel.shopType = val.shopType
  scopeModel.selectedShops = val.selectedShops
  storeForm.commercialIds = val.commercialIds
  storeForm.scope = (val.shopType === '全部店铺' ? 'all' : 'selected')
  storeForm.stores = val.selectedShops
}

function handleSavePayment() { ElMessage.success('支付方式配置保存成功') }
function handleSavePrint() { ElMessage.success('打印设置保存成功') }
function handleSaveStore() { ElMessage.success('适用门店配置保存成功') }

function handleAddReceipt() {
  isEdit.value = false
  receiptForm.name = ''
  receiptForm.code = ''
  receiptForm.description = ''
  receiptForm.isDefault = false
  formVisible.value = true
}

function handleEditReceipt(row: ReceiptItem) {
  isEdit.value = true
  receiptForm.name = row.name
  receiptForm.code = row.code
  receiptForm.description = row.description
  receiptForm.isDefault = row.isDefault
  formVisible.value = true
}

function handleDeleteReceipt(row: ReceiptItem) {
  ElMessageBox.confirm(`确认删除小票格式【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      receiptData.value = receiptData.value.filter(i => i.code !== row.code)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handleSetDefault(row: ReceiptItem) {
  receiptData.value.forEach(i => i.isDefault = false)
  const index = receiptData.value.findIndex(i => i.code === row.code)
  if (index !== -1) {
    receiptData.value[index].isDefault = true
    ElMessage.success('已设为默认')
  }
}

function handleSubmitReceipt() {
  if (!receiptForm.name) {
    ElMessage.warning('请输入格式名称')
    return
  }
  if (!receiptForm.code) {
    ElMessage.warning('请输入格式编码')
    return
  }
  if (receiptForm.isDefault) {
    receiptData.value.forEach(i => i.isDefault = false)
  }
  if (isEdit.value) {
    const index = receiptData.value.findIndex(i => i.code === receiptForm.code)
    if (index !== -1) {
      receiptData.value[index] = { ...receiptForm }
    }
    ElMessage.success('编辑成功')
  } else {
    receiptData.value.push({ ...receiptForm })
    ElMessage.success('添加成功')
  }
  formVisible.value = false
}
</script>
