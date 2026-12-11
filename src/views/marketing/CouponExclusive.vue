<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" class="filter-form">
        <el-form-item label="创建时间">
          <el-date-picker
            v-model="filterCreateTime"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            style="width: 260px"
          />
        </el-form-item>
        <el-form-item label="互斥组名称">
          <el-input v-model="filterName" placeholder="请输入互斥组名称" style="width: 160px" clearable />
        </el-form-item>
        <el-form-item label="创建人">
          <el-select v-model="filterCreator" placeholder="全部" style="width: 130px" clearable>
            <el-option label="全部" value="" />
            <el-option label="admin" value="admin" />
            <el-option label="张三" value="张三" />
            <el-option label="李四" value="李四" />
            <el-option label="王五" value="王五" />
            <el-option label="赵六" value="赵六" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="action-bar">
      <el-button type="primary" @click="handleCreate">新建互斥组</el-button>
    </div>

    <div class="table-container">
      <el-table :data="pagedData" v-loading="loading" stripe>
        <el-table-column prop="name" label="互斥组名称" min-width="200" show-overflow-tooltip />
        <el-table-column prop="couponCount" label="互斥优惠券数量" width="140" align="center" />
        <el-table-column prop="store" label="适用门店" width="180" show-overflow-tooltip />
        <el-table-column prop="shop" label="适用店铺" width="140" show-overflow-tooltip />
        <el-table-column prop="creator" label="创建人" width="100" />
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row)">编辑</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <div class="pagination-container">
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[10, 20, 50, 100]"
        :total="filteredData.length"
        layout="total, sizes, prev, pager, next, jumper"
        background
      />
    </div>

    <el-dialog v-model="formVisible" :title="isEdit ? '编辑互斥组' : '新建互斥组'" width="680px" :close-on-click-modal="false">
      <el-form :model="form" label-width="120px">
        <el-form-item label="* 互斥组名称" required>
          <el-input v-model="form.name" placeholder="请输入互斥组名称" maxlength="50" show-word-limit />
        </el-form-item>
        <el-divider content-position="left">选择互斥优惠券</el-divider>
        <el-form-item label="选择优惠券" required>
          <el-select v-model="form.coupons" multiple collapse-tags collapse-tags-tooltip placeholder="请选择互斥优惠券" style="width: 100%">
            <el-option label="10元无门槛优惠券" value="10元无门槛优惠券" />
            <el-option label="20元满减券（满200可用）" value="20元满减券" />
            <el-option label="50元满减券（满500可用）" value="50元满减券" />
            <el-option label="100元满减券（满1000可用）" value="100元满减券" />
            <el-option label="5元立减券" value="5元立减券" />
            <el-option label="超市满30减5元" value="超市满30减5元" />
            <el-option label="超市满100减15元" value="超市满100减15元" />
            <el-option label="服装品类满500减100" value="服装满500减100" />
            <el-option label="珠宝专享满1000减200" value="珠宝满1000减200" />
            <el-option label="新人专享券" value="新人专享券" />
          </el-select>
          <div class="form-tip">选择的优惠券在结算时将不可同时使用</div>
        </el-form-item>
        <el-divider content-position="left">适用范围</el-divider>
        <el-form-item label="* 适用门店" required>
          <el-select v-model="form.store" placeholder="请选择" style="width: 100%">
            <el-option label="全部门店" value="全部门店" />
            <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
            <el-option label="洋湖水街-麦当劳" value="洋湖水街-麦当劳" />
            <el-option label="洋湖水街-罗森" value="洋湖水街-罗森" />
            <el-option label="洋湖水街(永和大王)" value="洋湖水街(永和大王)" />
            <el-option label="洋湖水街(海底捞火锅)" value="洋湖水街(海底捞火锅)" />
          </el-select>
        </el-form-item>
        <el-form-item label="* 适用店铺" required>
          <el-select v-model="form.shop" placeholder="请选择" style="width: 100%">
            <el-option label="全部店铺" value="全部店铺" />
            <el-option label="超市" value="超市" />
            <el-option label="服装" value="服装" />
            <el-option label="珠宝" value="珠宝" />
            <el-option label="餐饮" value="餐饮" />
            <el-option label="数码" value="数码" />
          </el-select>
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="form.remark" type="textarea" :rows="2" placeholder="请输入备注" maxlength="200" show-word-limit />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="formVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="detailVisible" title="互斥组详情" width="560px">
      <el-descriptions v-if="currentRow" :column="2" border>
        <el-descriptions-item label="互斥组名称">{{ currentRow.name }}</el-descriptions-item>
        <el-descriptions-item label="创建人">{{ currentRow.creator }}</el-descriptions-item>
        <el-descriptions-item label="互斥优惠券数量">{{ currentRow.couponCount }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ currentRow.createTime }}</el-descriptions-item>
        <el-descriptions-item label="适用门店" :span="2">{{ currentRow.store }}</el-descriptions-item>
        <el-descriptions-item label="适用店铺" :span="2">{{ currentRow.shop }}</el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const loading = ref(false)
const currentPage = ref(1)
const pageSize = ref(10)

const filterCreateTime = ref('')
const filterName = ref('')
const filterCreator = ref('')

interface CouponExclusiveItem {
  id: number
  name: string
  couponCount: number
  store: string
  shop: string
  creator: string
  createTime: string
  coupons?: string[]
  remark?: string
}

const tableData = ref<CouponExclusiveItem[]>([
  { id: 1, name: '新人优惠券互斥组', couponCount: 5, store: '全部门店', shop: '全部店铺', creator: 'admin', createTime: '2026-07-10 09:00:00', coupons: ['10元无门槛优惠券', '新人专享券', '超市满30减5元'], remark: '新人专享互斥' },
  { id: 2, name: '会员专享互斥组', couponCount: 3, store: '全部门店', shop: '全部店铺', creator: '张三', createTime: '2026-07-05 14:30:00', coupons: ['20元满减券', '50元满减券'], remark: '' },
  { id: 3, name: '超市满减互斥组', couponCount: 4, store: '洋湖水街-瑞幸咖啡', shop: '超市', creator: '李四', createTime: '2026-07-08 10:15:00', coupons: ['超市满30减5元', '超市满100减15元', '5元立减券'], remark: '超市品类专属' },
  { id: 4, name: '服装品类互斥组', couponCount: 6, store: '洋湖水街-麦当劳', shop: '服装', creator: 'admin', createTime: '2026-07-01 16:45:00', coupons: ['服装满500减100', '20元满减券'], remark: '' },
  { id: 5, name: '珠宝专享互斥组', couponCount: 2, store: '洋湖水街-罗森', shop: '珠宝', creator: '王五', createTime: '2026-06-28 11:20:00', coupons: ['珠宝满1000减200'], remark: '高价值商品互斥' },
  { id: 6, name: '618大促互斥组', couponCount: 8, store: '全部门店', shop: '全部店铺', creator: 'admin', createTime: '2026-06-01 08:00:00', coupons: ['10元无门槛优惠券', '20元满减券', '50元满减券'], remark: '618大促期间' },
  { id: 7, name: '餐饮优惠券互斥组', couponCount: 3, store: '洋湖水街-瑞幸咖啡', shop: '餐饮', creator: '赵六', createTime: '2026-07-12 13:30:00', coupons: ['5元立减券'], remark: '' },
  { id: 8, name: '数码产品互斥组', couponCount: 4, store: '洋湖水街-麦当劳', shop: '数码', creator: '张三', createTime: '2026-07-15 09:45:00', coupons: ['100元满减券'], remark: '' },
  { id: 9, name: '中秋特惠互斥组', couponCount: 5, store: '全部门店', shop: '全部店铺', creator: 'admin', createTime: '2026-07-20 10:00:00', coupons: ['10元无门槛优惠券', '超市满100减15元'], remark: '中秋活动专属' },
  { id: 10, name: '会员日专属互斥组', couponCount: 3, store: '全部门店', shop: '全部店铺', creator: '李四', createTime: '2026-07-22 15:20:00', coupons: ['50元满减券'], remark: '' },
])

const filteredData = computed(() => {
  return tableData.value.filter(item => {
    if (filterName.value && !item.name.includes(filterName.value)) return false
    if (filterCreator.value && item.creator !== filterCreator.value) return false
    return true
  })
})

const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredData.value.slice(start, start + pageSize.value)
})

function handleSearch() { loading.value = true; setTimeout(() => { loading.value = false }, 300) }
function handleReset() {
  filterCreateTime.value = ''
  filterName.value = ''
  filterCreator.value = ''
  currentPage.value = 1
}

const formVisible = ref(false)
const isEdit = ref(false)
const currentRow = ref<CouponExclusiveItem | null>(null)

const form = reactive({
  name: '',
  coupons: [] as string[],
  store: '',
  shop: '',
  remark: '',
})

function handleCreate() {
  isEdit.value = false
  form.name = ''
  form.coupons = []
  form.store = ''
  form.shop = ''
  form.remark = ''
  formVisible.value = true
}

function handleEdit(row: CouponExclusiveItem) {
  isEdit.value = true
  currentRow.value = row
  form.name = row.name
  form.coupons = row.coupons ? [...row.coupons] : []
  form.store = row.store
  form.shop = row.shop
  form.remark = row.remark || ''
  formVisible.value = true
}

function handleView(row: CouponExclusiveItem) {
  currentRow.value = row
  detailVisible.value = true
}

const detailVisible = ref(false)

function handleSubmit() {
  if (!form.name.trim()) { ElMessage.warning('请输入互斥组名称'); return }
  if (form.coupons.length === 0) { ElMessage.warning('请选择至少一张优惠券'); return }
  if (!form.store) { ElMessage.warning('请选择适用门店'); return }
  if (!form.shop) { ElMessage.warning('请选择适用店铺'); return }

  if (isEdit.value && currentRow.value) {
    currentRow.value.name = form.name
    currentRow.value.coupons = [...form.coupons]
    currentRow.value.couponCount = form.coupons.length
    currentRow.value.store = form.store
    currentRow.value.shop = form.shop
    currentRow.value.remark = form.remark
    ElMessage.success('编辑成功')
  } else {
    const newItem: CouponExclusiveItem = {
      id: Date.now(),
      name: form.name,
      couponCount: form.coupons.length,
      store: form.store,
      shop: form.shop,
      creator: '当前用户',
      createTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
      coupons: [...form.coupons],
      remark: form.remark,
    }
    tableData.value.unshift(newItem)
    ElMessage.success('创建成功')
  }
  formVisible.value = false
}

function handleDelete(row: CouponExclusiveItem) {
  ElMessageBox.confirm(`确认删除互斥组【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => { tableData.value = tableData.value.filter(i => i.id !== row.id); ElMessage.success('删除成功') })
    .catch(() => {})
}
</script>

<style scoped lang="scss">
.filter-bar {
  background: #fff;
  padding: 16px 20px 0;
  border-radius: 4px;
  margin-bottom: 12px;
}
.action-bar {
  background: #fff;
  padding: 12px 20px;
  border-radius: 4px 4px 0 0;
  display: flex;
  gap: 10px;
}
.table-container {
  background: #fff;
  padding: 0 20px 16px;
  border-radius: 0 0 4px 4px;
}
.pagination-container {
  background: #fff;
  padding: 16px 20px;
  margin-top: 12px;
  border-radius: 4px;
  display: flex;
  justify-content: flex-end;
}
.form-tip {
  font-size: 12px;
  color: #909399;
  margin-top: 6px;
}
</style>
