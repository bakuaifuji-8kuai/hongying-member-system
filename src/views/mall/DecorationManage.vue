<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" class="filter-form">
        <el-form-item label="装修名称">
          <el-input v-model="filterName" placeholder="请输入装修名称" style="width: 180px" clearable />
        </el-form-item>
        <el-form-item label="所属类型">
          <el-select v-model="filterType" placeholder="全部" style="width: 130px" clearable>
            <el-option label="全部" value="" />
            <el-option label="商场装修" value="商场装修" />
            <el-option label="店铺装修" value="店铺装修" />
          </el-select>
        </el-form-item>
        <el-form-item label="所属商场">
          <el-select v-model="filterMall" placeholder="全部" style="width: 160px" clearable>
            <el-option label="全部" value="" />
            <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
            <el-option label="洋湖水街-麦当劳" value="洋湖水街-麦当劳" />
            <el-option label="洋湖水街(广州天河店)" value="洋湖水街(广州天河店)" />
          </el-select>
        </el-form-item>
        <el-form-item label="所属店铺">
          <el-select v-model="filterShop" placeholder="全部" style="width: 140px" clearable>
            <el-option label="全部" value="" />
            <el-option label="优衣库(洋湖水街店)" value="优衣库(洋湖水街店)" />
            <el-option label="耐克旗舰店" value="耐克旗舰店" />
            <el-option label="阿迪达斯专柜" value="阿迪达斯专柜" />
          </el-select>
        </el-form-item>
        <el-form-item label="装修状态">
          <el-select v-model="filterStatus" placeholder="全部" style="width: 120px" clearable>
            <el-option label="全部" value="" />
            <el-option label="草稿" value="草稿" />
            <el-option label="装修中" value="装修中" />
            <el-option label="已发布" value="已发布" />
            <el-option label="已下线" value="已下线" />
          </el-select>
        </el-form-item>
        <el-form-item label="版本号">
          <el-input v-model="filterVersion" placeholder="请输入版本号" style="width: 140px" clearable />
        </el-form-item>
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
        <el-form-item label="创建人">
          <el-select v-model="filterCreator" placeholder="全部" style="width: 120px" clearable>
            <el-option label="全部" value="" />
            <el-option label="admin" value="admin" />
            <el-option label="张三" value="张三" />
            <el-option label="李四" value="李四" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <el-tabs v-model="activeTab" class="content-tabs">
      <el-tab-pane label="全部" name="all" />
      <el-tab-pane label="草稿" name="草稿" />
      <el-tab-pane label="装修中" name="装修中" />
      <el-tab-pane label="已发布" name="已发布" />
      <el-tab-pane label="已下线" name="已下线" />
    </el-tabs>

    <div class="action-bar">
      <el-button type="primary" @click="handleCreate">
        <el-icon><Plus /></el-icon>新建装修
      </el-button>
      <el-button type="success" @click="handleExport">
        <el-icon><Download /></el-icon>导出
      </el-button>
      <el-button type="warning" @click="handleBatchPublish" :disabled="canBatchPublish === 0">
        <el-icon><Promotion /></el-icon>批量发布
      </el-button>
      <el-button type="info" @click="handleBatchOffline" :disabled="canBatchOffline === 0">
        <el-icon><SwitchButton /></el-icon>批量下线
      </el-button>
    </div>

    <div class="table-container">
      <el-table :data="filteredData" v-loading="loading" stripe @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="55" />
        <el-table-column prop="code" label="装修编码" width="120" />
        <el-table-column prop="name" label="装修名称" min-width="160" show-overflow-tooltip />
        <el-table-column prop="type" label="类型" width="180" align="center">
          <template #default="{ row }">
            <el-tag size="small" :type="(row.type && row.type.includes('商城')) ? 'primary' : 'success'">{{ row.type || row.pageType || '-' }}</el-tag>
            <el-tag v-if="(row.pageType && ['mall','pointMall','member'].includes(row.pageType)) || (row.type && (typeof row.type === 'string' && (row.type.includes('商城') || row.type.includes('首页') || row.type.includes('会员') || row.type.includes('积分'))))"
              type="success" effect="dark" size="small" style="margin-left:4px">🟢 小程序使用中</el-tag>
            <el-tag v-else type="info" effect="plain" size="small" style="margin-left:4px">非小程序</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="mallName" label="所属商场" width="160" show-overflow-tooltip />
        <el-table-column prop="shopName" label="所属店铺" width="140" show-overflow-tooltip />
        <el-table-column prop="version" label="版本号" width="90" align="center" />
        <el-table-column prop="status" label="状态" width="90" align="center">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="预览" width="70" align="center">
          <template #default="{ row }">
            <el-image :src="row.preview" style="width: 36px; height: 50px" fit="cover" :preview-src-list="[row.preview]" />
          </template>
        </el-table-column>
        <el-table-column prop="creator" label="创建人" width="90" />
        <el-table-column prop="createTime" label="创建时间" width="170" />
        <el-table-column prop="publishTime" label="发布时间" width="170" />
        <el-table-column label="操作" width="280" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
            <el-button type="success" link size="small" @click="handleDecorate(row as any)">装修</el-button>
            <el-dropdown v-if="row.status === '已发布'" @command="(cmd: string) => handleCommand(cmd, row as any)">
              <el-button type="info" link size="small">
                更多<el-icon class="el-icon--right"><ArrowDown /></el-icon>
              </el-button>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="offline">下线</el-dropdown-item>
                  <el-dropdown-item command="copy">复制</el-dropdown-item>
                  <el-dropdown-item command="history">版本记录</el-dropdown-item>
                  <el-dropdown-item command="delete" divided>删除</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
            <el-dropdown v-else @command="(cmd: string) => handleCommand(cmd, row as any)">
              <el-button type="info" link size="small">
                更多<el-icon class="el-icon--right"><ArrowDown /></el-icon>
              </el-button>
              <template #dropdown>
                <el-dropdown-item v-if="row.status === '草稿' || row.status === '装修中'" command="publish">发布</el-dropdown-item>
                <el-dropdown-item command="copy">复制</el-dropdown-item>
                <el-dropdown-item command="history">版本记录</el-dropdown-item>
                <el-dropdown-item command="delete" divided>删除</el-dropdown-item>
              </template>
            </el-dropdown>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <div class="pagination-container">
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[10, 20, 50, 100]"
        :total="total"
        layout="total, sizes, prev, pager, next, jumper"
        background
      />
    </div>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑装修' : '新建装修'" width="680px">
      <el-form :model="form" label-width="100px" ref="formRef" :rules="rules">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="装修编码" prop="code">
              <el-input v-model="form.code" placeholder="请输入装修编码" :disabled="isEdit" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="装修名称" prop="name">
              <el-input v-model="form.name" placeholder="请输入装修名称" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="装修类型" prop="type">
              <el-radio-group v-model="form.type">
                <el-radio label="商场装修">商场装修</el-radio>
                <el-radio label="店铺装修">店铺装修</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="所属商场" prop="mallName">
              <el-select v-model="form.mallName" placeholder="请选择商场" style="width: 100%">
                <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
                <el-option label="洋湖水街-麦当劳" value="洋湖水街-麦当劳" />
                <el-option label="洋湖水街(广州天河店)" value="洋湖水街(广州天河店)" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12" v-if="form.type === '店铺装修'">
            <el-form-item label="所属店铺" prop="shopName">
              <el-select v-model="form.shopName" placeholder="请选择店铺" style="width: 100%">
                <el-option label="优衣库(洋湖水街店)" value="优衣库(洋湖水街店)" />
                <el-option label="耐克旗舰店" value="耐克旗舰店" />
                <el-option label="阿迪达斯专柜" value="阿迪达斯专柜" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="页面模板">
              <el-select v-model="form.templateId" placeholder="请选择页面模板" style="width: 100%" clearable>
                <el-option label="简约风商场首页模板" value="T001" />
                <el-option label="节日促销专题模板" value="T002" />
                <el-option label="品牌店铺首页模板" value="T003" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="装修描述">
          <el-input v-model="form.description" type="textarea" :rows="3" placeholder="请输入装修描述" />
        </el-form-item>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="状态">
              <el-radio-group v-model="form.status">
                <el-radio label="草稿">草稿</el-radio>
                <el-radio label="装修中">装修中</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="版本号">
              <el-input v-model="form.version" placeholder="v1.0.0" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="viewVisible" title="装修详情" width="760px">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="装修编码">{{ currentView.code }}</el-descriptions-item>
        <el-descriptions-item label="装修名称">{{ currentView.name }}</el-descriptions-item>
        <el-descriptions-item label="装修类型">
          <el-tag size="small">{{ currentView.type }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="版本号">{{ currentView.version }}</el-descriptions-item>
        <el-descriptions-item label="所属商场">{{ currentView.mallName }}</el-descriptions-item>
        <el-descriptions-item label="所属店铺">{{ currentView.shopName || '-' }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="getStatusType(currentView.status)" size="small">{{ currentView.status }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="使用模板">{{ currentView.templateName || '-' }}</el-descriptions-item>
        <el-descriptions-item label="创建人">{{ currentView.creator }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ currentView.createTime }}</el-descriptions-item>
        <el-descriptions-item label="发布时间">{{ currentView.publishTime || '-' }}</el-descriptions-item>
        <el-descriptions-item label="最后修改时间">{{ currentView.updateTime }}</el-descriptions-item>
        <el-descriptions-item label="装修描述" :span="2">{{ currentView.description }}</el-descriptions-item>
        <el-descriptions-item label="预览图" :span="2">
          <el-image :src="currentView.preview" style="width: 220px; height: 320px" fit="cover" :preview-src-list="[currentView.preview]" />
        </el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="viewVisible = false">关闭</el-button>
        <el-button type="primary" @click="handleEditFromView">去编辑</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="historyVisible" title="版本记录" width="700px">
      <el-table :data="historyList" border stripe>
        <el-table-column prop="version" label="版本号" width="100" align="center" />
        <el-table-column prop="status" label="状态" width="90" align="center">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="creator" label="操作人" width="90" />
        <el-table-column prop="time" label="操作时间" width="170" />
        <el-table-column prop="remark" label="备注" min-width="160" show-overflow-tooltip />
        <el-table-column label="操作" width="150" fixed="right" align="center">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleViewVersion(row as any)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleRollback(row as any)">回滚</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import { Plus, Download, Promotion, SwitchButton, ArrowDown } from '@element-plus/icons-vue'

const router = useRouter()

const loading = ref(false)
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(68)

const filterName = ref('')
const filterType = ref('')
const filterMall = ref('')
const filterShop = ref('')
const filterStatus = ref('')
const filterVersion = ref('')
const filterCreateTime = ref('')
const filterCreator = ref('')

const activeTab = ref('all')

const selectedRows = ref<any[]>([])

const previewImg = 'https://via.placeholder.com/220x320/67c23a/ffffff?text=Decoration'

interface DecorationItem {
  id: number
  code: string
  name: string
  type: string
  mallName: string
  shopName: string
  version: string
  status: string
  preview: string
  creator: string
  createTime: string
  publishTime: string
  updateTime: string
  description: string
  templateId: string
  templateName: string
}

const tableData = ref<DecorationItem[]>([
  { id: 1, code: 'D001', name: '瑞幸咖啡首页装修V2', type: '商场装修', mallName: '洋湖水街-瑞幸咖啡', shopName: '', version: 'v2.1.0', status: '已发布', preview: previewImg, creator: 'admin', createTime: '2026-06-01 10:00:00', publishTime: '2026-07-15 14:30:00', updateTime: '2026-07-20 16:00:00', description: '瑞幸咖啡首页全新升级，优化了商品展示和导航布局。', templateId: 'T001', templateName: '简约风商场首页模板' },
  { id: 2, code: 'D002', name: '麦当劳首页', type: '商场装修', mallName: '洋湖水街-麦当劳', shopName: '', version: 'v1.5.2', status: '装修中', preview: previewImg, creator: '张三', createTime: '2026-06-10 09:30:00', publishTime: '', updateTime: '2026-07-22 11:20:00', description: '麦当劳首页优化中，新增活动专区模块。', templateId: 'T001', templateName: '简约风商场首页模板' },
  { id: 3, code: 'D003', name: '优衣库店铺装修', type: '店铺装修', mallName: '洋湖水街-瑞幸咖啡', shopName: '优衣库(洋湖水街店)', version: 'v3.0.0', status: '已发布', preview: previewImg, creator: '李四', createTime: '2026-05-20 14:00:00', publishTime: '2026-07-01 10:00:00', updateTime: '2026-07-10 09:30:00', description: '优衣库品牌店铺全面升级，秋季新品主题。', templateId: 'T003', templateName: '品牌店铺首页模板' },
  { id: 4, code: 'D004', name: '耐克旗舰店装修', type: '店铺装修', mallName: '洋湖水街-麦当劳', shopName: '耐克旗舰店', version: 'v2.0.1', status: '草稿', preview: previewImg, creator: '王五', createTime: '2026-07-01 16:00:00', publishTime: '', updateTime: '2026-07-18 15:00:00', description: '耐克旗舰店新版本装修草稿。', templateId: 'T003', templateName: '品牌店铺首页模板' },
  { id: 5, code: 'D005', name: '广州天河店首页', type: '商场装修', mallName: '洋湖水街(广州天河店)', shopName: '', version: 'v1.0.0', status: '已下线', preview: previewImg, creator: 'admin', createTime: '2026-04-15 08:30:00', publishTime: '2026-05-01 00:00:00', updateTime: '2026-06-30 23:59:59', description: '广州天河店旧版本装修，已下线。', templateId: 'T001', templateName: '简约风商场首页模板' },
  { id: 6, code: 'D006', name: '阿迪达斯专柜装修', type: '店铺装修', mallName: '洋湖水街-瑞幸咖啡', shopName: '阿迪达斯专柜', version: 'v1.2.0', status: '已发布', preview: previewImg, creator: '张三', createTime: '2026-06-20 10:30:00', publishTime: '2026-07-10 12:00:00', updateTime: '2026-07-15 14:00:00', description: '阿迪达斯专柜装修，运动风格主题。', templateId: 'T003', templateName: '品牌店铺首页模板' },
  { id: 7, code: 'D007', name: '瑞幸咖啡会员中心', type: '商场装修', mallName: '洋湖水街-瑞幸咖啡', shopName: '', version: 'v1.1.0', status: '已发布', preview: previewImg, creator: 'admin', createTime: '2026-05-10 11:00:00', publishTime: '2026-06-01 09:00:00', updateTime: '2026-07-05 10:30:00', description: '瑞幸咖啡会员中心页面装修。', templateId: '', templateName: '' },
  { id: 8, code: 'D008', name: '双十一大促专题页', type: '商场装修', mallName: '洋湖水街-瑞幸咖啡', shopName: '', version: 'v1.0.0', status: '装修中', preview: previewImg, creator: '李四', createTime: '2026-07-15 09:00:00', publishTime: '', updateTime: '2026-07-23 17:00:00', description: '双十一大促活动专题页面装修中。', templateId: 'T002', templateName: '节日促销专题模板' },
  { id: 9, code: 'D009', name: '瑞幸咖啡超市专区', type: '商场装修', mallName: '洋湖水街-瑞幸咖啡', shopName: '', version: 'v2.0.0', status: '已发布', preview: previewImg, creator: '王五', createTime: '2026-06-05 14:00:00', publishTime: '2026-07-01 08:00:00', updateTime: '2026-07-12 11:00:00', description: '超市专区页面装修优化。', templateId: '', templateName: '' },
  { id: 10, code: 'D010', name: '新品上市专题页', type: '店铺装修', mallName: '洋湖水街-麦当劳', shopName: '优衣库(洋湖水街店)', version: 'v1.0.0', status: '草稿', preview: previewImg, creator: '张三', createTime: '2026-07-20 13:00:00', publishTime: '', updateTime: '2026-07-22 10:00:00', description: '优衣库新品上市专题页面。', templateId: 'T002', templateName: '节日促销专题模板' },
])

const filteredData = computed(() => {
  return tableData.value.filter(i => {
    if (activeTab.value !== 'all' && i.status !== activeTab.value) return false
    if (filterName.value && !i.name.includes(filterName.value)) return false
    if (filterType.value && i.type !== filterType.value) return false
    if (filterMall.value && i.mallName !== filterMall.value) return false
    if (filterShop.value && i.shopName !== filterShop.value) return false
    if (filterStatus.value && i.status !== filterStatus.value) return false
    if (filterVersion.value && !i.version.includes(filterVersion.value)) return false
    if (filterCreator.value && i.creator !== filterCreator.value) return false
    return true
  })
})

const canBatchPublish = computed(() => {
  return selectedRows.value.filter(r => r.status === '草稿' || r.status === '装修中').length
})

const canBatchOffline = computed(() => {
  return selectedRows.value.filter(r => r.status === '已发布').length
})

function getStatusType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  const map: Record<string, 'primary' | 'success' | 'info' | 'warning' | 'danger'> = {
    '草稿': 'info',
    '装修中': 'warning',
    '已发布': 'success',
    '已下线': 'danger',
  }
  return map[status] || 'info'
}

const dialogVisible = ref(false)
const isEdit = ref(false)
const editId = ref<number | null>(null)
const formRef = ref<FormInstance>()
const form = reactive({
  code: '',
  name: '',
  type: '商场装修',
  mallName: '',
  shopName: '',
  version: 'v1.0.0',
  status: '草稿',
  description: '',
  templateId: '',
})

const rules: FormRules = {
  code: [{ required: true, message: '请输入装修编码', trigger: 'blur' }],
  name: [{ required: true, message: '请输入装修名称', trigger: 'blur' }],
  type: [{ required: true, message: '请选择装修类型', trigger: 'change' }],
  mallName: [{ required: true, message: '请选择所属商场', trigger: 'change' }],
}

const viewVisible = ref(false)
const currentView = reactive<DecorationItem>({
  id: 0, code: '', name: '', type: '', mallName: '', shopName: '', version: '', status: '',
  preview: '', creator: '', createTime: '', publishTime: '', updateTime: '', description: '',
  templateId: '', templateName: '',
})

const historyVisible = ref(false)
const historyList = ref([
  { version: 'v2.1.0', status: '已发布', creator: 'admin', time: '2026-07-15 14:30:00', remark: '正式发布' },
  { version: 'v2.0.1', status: '装修中', creator: 'admin', time: '2026-07-10 16:00:00', remark: '优化商品列表布局' },
  { version: 'v2.0.0', status: '装修中', creator: '张三', time: '2026-07-01 10:00:00', remark: '大版本升级' },
  { version: 'v1.5.2', status: '已下线', creator: '李四', time: '2026-06-15 09:30:00', remark: '旧版本下线' },
])

function handleSearch() {
  loading.value = true
  setTimeout(() => loading.value = false, 500)
}

function handleReset() {
  filterName.value = ''
  filterType.value = ''
  filterMall.value = ''
  filterShop.value = ''
  filterStatus.value = ''
  filterVersion.value = ''
  filterCreateTime.value = '' as any
  filterCreator.value = ''
}

function handleSelectionChange(val: any[]) {
  selectedRows.value = val
}

function handleCreate() {
  isEdit.value = false
  editId.value = null
  form.code = ''
  form.name = ''
  form.type = '商场装修'
  form.mallName = ''
  form.shopName = ''
  form.version = 'v1.0.0'
  form.status = '草稿'
  form.description = ''
  form.templateId = ''
  dialogVisible.value = true
}

function handleEdit(row: DecorationItem) {
  isEdit.value = true
  editId.value = row.id
  form.code = row.code
  form.name = row.name
  form.type = row.type
  form.mallName = row.mallName
  form.shopName = row.shopName
  form.version = row.version
  form.status = row.status === '已发布' || row.status === '已下线' ? '装修中' : row.status
  form.description = row.description
  form.templateId = row.templateId
  dialogVisible.value = true
}

function handleSave() {
  formRef.value?.validate(valid => {
    if (!valid) return
    if (isEdit.value && editId.value !== null) {
      const item = tableData.value.find(i => i.id === editId.value)
      if (item) {
        item.name = form.name
        item.type = form.type
        item.mallName = form.mallName
        item.shopName = form.shopName
        item.version = form.version
        item.status = form.status
        item.description = form.description
        item.templateId = form.templateId
        item.updateTime = '2026-07-24 10:00:00'
      }
      ElMessage.success('编辑成功')
    } else {
      const newId = Math.max(...tableData.value.map(i => i.id), 0) + 1
      tableData.value.unshift({
        id: newId,
        code: form.code,
        name: form.name,
        type: form.type,
        mallName: form.mallName,
        shopName: form.shopName,
        version: form.version,
        status: form.status,
        preview: previewImg,
        creator: 'admin',
        createTime: '2026-07-24 10:00:00',
        publishTime: '',
        updateTime: '2026-07-24 10:00:00',
        description: form.description,
        templateId: form.templateId,
        templateName: form.templateId ? '选择的模板' : '',
      })
      total.value++
      ElMessage.success('新建成功')
    }
    dialogVisible.value = false
  })
}

function handleView(row: DecorationItem) {
  Object.assign(currentView, row)
  viewVisible.value = true
}

function handleEditFromView() {
  viewVisible.value = false
  handleEdit(currentView)
}

function handleDecorate(row: DecorationItem) {
  if (row.type === '商场装修') {
    router.push('/mall/decoration')
  } else {
    router.push('/mall/shop-decorate')
  }
}

function handleCommand(cmd: string, row: DecorationItem) {
  if (cmd === 'publish') {
    ElMessageBox.confirm(`确认发布装修【${row.name}】吗？`, '提示', { type: 'warning' })
      .then(() => {
        row.status = '已发布'
        row.publishTime = '2026-07-24 10:00:00'
        ElMessage.success('发布成功')
      })
      .catch(() => {})
  } else if (cmd === 'offline') {
    ElMessageBox.confirm(`确认下线装修【${row.name}】吗？`, '提示', { type: 'warning' })
      .then(() => {
        row.status = '已下线'
        ElMessage.success('下线成功')
      })
      .catch(() => {})
  } else if (cmd === 'copy') {
    const newId = Math.max(...tableData.value.map(i => i.id), 0) + 1
    tableData.value.unshift({
      ...row,
      id: newId,
      code: `${row.code}-COPY`,
      name: `${row.name}-副本`,
      version: 'v1.0.0',
      status: '草稿',
      publishTime: '',
      creator: 'admin',
      createTime: '2026-07-24 10:00:00',
      updateTime: '2026-07-24 10:00:00',
    })
    total.value++
    ElMessage.success('复制成功')
  } else if (cmd === 'history') {
    historyVisible.value = true
  } else if (cmd === 'delete') {
    handleDelete(row)
  }
}

function handleDelete(row: DecorationItem) {
  ElMessageBox.confirm(`确认删除装修【${row.name}】吗？删除后数据不可恢复！`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(i => i.id !== row.id)
      total.value--
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handleBatchPublish() {
  if (canBatchPublish.value === 0) return
  ElMessageBox.confirm(`确认发布选中的 ${canBatchPublish.value} 个装修吗？`, '提示', { type: 'warning' })
    .then(() => {
      selectedRows.value.forEach(row => {
        if (row.status === '草稿' || row.status === '装修中') {
          row.status = '已发布'
          row.publishTime = '2026-07-24 10:00:00'
        }
      })
      ElMessage.success('批量发布成功')
    })
    .catch(() => {})
}

function handleBatchOffline() {
  if (canBatchOffline.value === 0) return
  ElMessageBox.confirm(`确认下线选中的 ${canBatchOffline.value} 个装修吗？`, '提示', { type: 'warning' })
    .then(() => {
      selectedRows.value.forEach(row => {
        if (row.status === '已发布') {
          row.status = '已下线'
        }
      })
      ElMessage.success('批量下线成功')
    })
    .catch(() => {})
}

function handleViewVersion(row: any) {
  ElMessage.info(`查看版本 ${row.version}`)
}

function handleRollback(row: any) {
  ElMessageBox.confirm(`确认回滚到版本 ${row.version} 吗？`, '提示', { type: 'warning' })
    .then(() => {
      ElMessage.success('回滚成功')
      historyVisible.value = false
    })
    .catch(() => {})
}

function handleExport() {
  ElMessage.success('正在导出装修数据，请稍候...')
}
</script>

<style scoped lang="scss">
.filter-bar {
  background: #fff;
  padding: 16px 20px 0;
  border-radius: 4px;
  margin-bottom: 12px;
}
.content-tabs {
  background: #fff;
  padding: 0 20px;
  border-radius: 4px 4px 0 0;
  :deep(.el-tabs__header) { margin-bottom: 0; }
}
.action-bar {
  background: #fff;
  padding: 12px 20px;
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
</style>
