<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" class="filter-form">
        <el-form-item label="成为会员时间">
          <el-date-picker
            v-model="filterBecomeTime"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="YYYY-MM-DD"
            style="width: 260px"
          />
        </el-form-item>
        <el-form-item label="开卡时间">
          <el-date-picker
            v-model="filterCardTime"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="YYYY-MM-DD"
            style="width: 260px"
          />
        </el-form-item>
        <el-form-item label="首次登录微信小程序时间">
          <el-date-picker
            v-model="filterFirstLoginTime"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="YYYY-MM-DD"
            style="width: 260px"
          />
        </el-form-item>
        <el-form-item label="微信昵称">
          <el-input v-model="filterWechatName" placeholder="请输入" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item label="会员手机号">
          <el-input v-model="filterPhone" placeholder="请输入" clearable style="width: 160px" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleFilter">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="action-bar">
      <el-button type="primary" @click="handleCreate">新建会员</el-button>
      <el-button type="success" @click="handleImport">导入会员</el-button>
    </div>

    <div class="export-bar">
      <div class="export-right">
        <el-link type="primary" @click="handleViewExportHistory">查看导出历史</el-link>
        <el-button type="primary" style="margin-left: 16px" @click="handleBatchExport">批量导出</el-button>
      </div>
    </div>

    <el-table :data="filteredTableData" border stripe v-loading="loading" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" />
      <el-table-column label="序号" type="index" width="60" align="center" />
      <el-table-column prop="wechatName" label="微信昵称" min-width="140" />
      <el-table-column prop="name" label="会员姓名" width="110" />
      <el-table-column prop="phone" label="会员手机号" width="140" />
      <el-table-column prop="cardNo" label="会员卡号" width="140" />
      <el-table-column prop="level" label="会员等级" width="110" align="center">
        <template #default="{ row }">
          <el-tag
            :style="{
              background: row.levelColor || levelThemeOf(row.level),
              border: 'none',
              color: '#fff',
            }"
            effect="dark"
            round
          >
            {{ row.level }}
          </el-tag>
        </template>
      </el-table-column>
      <!-- 标签（从 LabelLibrary localStorage 动态同步） -->
      <el-table-column label="标签" min-width="180">
        <template #default="{ row }">
          <template v-if="row.tags?.length">
            <el-tag
              v-for="t in row.tags"
              :key="t"
              size="small"
              effect="plain"
              style="margin-right: 4px; margin-bottom: 2px;"
            >{{ t }}</el-tag>
          </template>
          <span v-else style="color: #c0c4cc; font-size: 12px;">-</span>
        </template>
      </el-table-column>
      <!-- 累计消费 -->
      <el-table-column label="累计消费" width="130" align="right">
        <template #default="{ row }">
          <span style="font-weight: 600;">¥ {{ (row.totalAmount ?? 0).toLocaleString() }}</span>
        </template>
      </el-table-column>
      <!-- 成长值 + 进度条 -->
      <el-table-column label="成长值" min-width="220">
        <template #default="{ row }">
          <div style="display: flex; flex-direction: column; gap: 2px;">
            <div style="font-weight: 600; color: var(--el-text-color-primary);">
              {{ row.growthValue?.toLocaleString() ?? 0 }}
              <span style="color: #909399; font-size: 12px; font-weight: normal;">成长值</span>
            </div>
            <el-progress
              :percentage="row.progress ?? 0"
              :color="row.levelColor || '#409eff'"
              :stroke-width="8"
              :show-text="false"
              style="width: 160px;"
            />
            <div style="font-size: 12px; color: #909399;">
              <template v-if="row.nextLevelName">
                距{{ row.nextLevelName }}还差¥{{ (row.gapToNext ?? row.nextLevelThreshold ?? 0).toLocaleString() }}
              </template>
              <template v-else>已是最高等级</template>
            </div>
          </div>
        </template>
      </el-table-column>
      <!-- 等级到期 -->
      <el-table-column label="等级到期" width="180">
        <template #default="{ row }">
          <template v-if="row.levelExpireTime">
            <div style="font-size: 13px;">{{ row.levelExpireTime }}</div>
            <el-tag
              v-if="row.downgradeTarget"
              type="danger"
              size="small"
              effect="light"
              style="margin-top: 2px;"
            >到期降级为 {{ row.downgradeTarget }}</el-tag>
            <el-tag v-else-if="String(row.levelExpireTime).includes('永久')" type="success" size="small" style="margin-top: 2px;">永久</el-tag>
          </template>
          <span v-else style="color: #c0c4cc;">-</span>
        </template>
      </el-table-column>
      <el-table-column prop="becomeTime" label="成为会员时间" width="170" />
      <el-table-column prop="cardTime" label="开卡时间" width="170" />
      <el-table-column prop="firstLoginTime" label="首次登录小程序时间" width="170" />
      <el-table-column label="注册来源" min-width="160">
        <template #default="{ row }">
          <span>{{ renderSource(row) }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="guide" label="推荐人" width="100" align="center">
        <template #default="{ row }">
          <span>{{ row.guide || '-' }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="status" label="状态" width="80" align="center">
        <template #default="{ row }">
          <el-tag :type="row.status === 1 ? 'success' : 'danger'">{{ row.status === 1 ? '正常' : '禁用' }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="200" fixed="right">
        <template #default="{ row }">
          <el-button type="primary" link size="small" @click="handleView(row as CustomerItem)">查看</el-button>
          <el-button type="warning" link size="small" @click="handleEdit(row as CustomerItem)">编辑</el-button>
          <el-button :type="row.status === 1 ? 'danger' : 'success'" link size="small" @click="handleToggleStatus(row as CustomerItem)">
            {{ row.status === 1 ? '禁用' : '启用' }}
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <div class="pagination-wrapper">
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :total="total"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        background
        @current-change="handlePageChange"
        @size-change="handlePageChange"
      />
    </div>

    <el-dialog v-model="detailVisible" title="会员详情" width="640px">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="会员姓名">{{ currentRow?.name }}</el-descriptions-item>
        <el-descriptions-item label="微信昵称">{{ currentRow?.wechatName }}</el-descriptions-item>
        <el-descriptions-item label="手机号">{{ currentRow?.phone }}</el-descriptions-item>
        <el-descriptions-item label="会员卡号">{{ currentRow?.cardNo }}</el-descriptions-item>
        <el-descriptions-item label="会员等级">
          <el-tag
            :style="{
              background: (currentRow?.levelColor) || levelThemeOf(currentRow?.level || ''),
              border: 'none',
              color: '#fff',
            }"
            effect="dark"
            round
          >
            {{ currentRow?.level }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="累计消费">
          <b>¥ {{ (currentRow?.totalAmount ?? 0).toLocaleString() }}</b>
        </el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="currentRow?.status === 1 ? 'success' : 'danger'">{{ currentRow?.status === 1 ? '正常' : '禁用' }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="成为会员时间">{{ currentRow?.becomeTime }}</el-descriptions-item>
        <el-descriptions-item label="开卡时间">{{ currentRow?.cardTime }}</el-descriptions-item>
        <el-descriptions-item label="首次登录小程序时间">{{ currentRow?.firstLoginTime }}</el-descriptions-item>
        <el-descriptions-item label="推荐人">{{ currentRow?.guide || '-' }}</el-descriptions-item>
        <el-descriptions-item label="性别">{{ currentRow?.gender }}</el-descriptions-item>
        <el-descriptions-item label="生日">{{ currentRow?.birthday }}</el-descriptions-item>
        <el-descriptions-item label="年龄">{{ currentRow?.age ? currentRow?.age + '岁' : '-' }}</el-descriptions-item>
        <el-descriptions-item label="注册来源">
          <el-tag v-if="currentRow?.commercialId || currentRow?.storeId" size="small" type="primary">
            {{ renderSource(currentRow!) }}
          </el-tag>
          <el-tag v-else size="small" type="info">{{ currentRow?.registerSource || '-' }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="邮寄地址" :span="2">
          {{ [currentRow?.mailProvince, currentRow?.mailCity, currentRow?.mailDistrict, currentRow?.mailDetail].filter(Boolean).join(' ') || '-' }}
        </el-descriptions-item>
        <!-- 会员标签（可点击跳转到标签管理页） -->
        <el-descriptions-item label="会员标签" :span="2">
          <div style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center;">
            <template v-if="(currentRow?.tags?.length ?? 0) > 0">
              <el-tag
                v-for="tag in currentRow?.tags || []"
                :key="tag"
                size="small"
                effect="plain"
                class="member-tag-clickable"
                @click="goTagManage(tag)"
              >
                {{ tag }}
              </el-tag>
            </template>
            <el-tag v-else size="small" type="info">暂无标签</el-tag>
            <el-link
              type="primary"
              style="margin-left: 8px;"
              @click="goTagManage()"
            >
              管理标签 →
            </el-link>
          </div>
        </el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">{{ currentRow?.remark }}</el-descriptions-item>
        <!-- 成长值进度 section -->
        <el-descriptions-item label="当前成长值">
          <span style="color: var(--el-color-primary); font-weight: 600;">{{ currentRow?.growthValue?.toLocaleString() ?? 0 }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="等级进度">
          <el-progress
            :percentage="currentRow?.progress ?? 0"
            :color="currentRow?.levelColor || '#409eff'"
            style="width: 200px;"
          />
        </el-descriptions-item>
        <el-descriptions-item label="下一等级">
          {{ currentRow?.nextLevelName || '已是最高等级' }}
          <template v-if="currentRow?.nextLevelName">
            （需累计消费 ¥ {{ (currentRow?.nextLevelThreshold ?? 0).toLocaleString() }}）
          </template>
        </el-descriptions-item>
        <el-descriptions-item label="等级到期时间">
          {{ currentRow?.levelExpireTime || '未设置' }}
          <el-tag
            v-if="currentRow?.downgradeTarget"
            type="danger"
            size="small"
            effect="light"
            style="margin-left: 6px;"
          >到期降级为 {{ currentRow.downgradeTarget }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="累计成长值">
          {{ currentRow?.totalGrowth?.toLocaleString() ?? 0 }}
        </el-descriptions-item>
        <el-descriptions-item label="等级编号">
          {{ currentRow?.levelCode || '-' }}<template v-if="currentRow?.levelNo"> / No.{{ currentRow.levelNo }}</template>
        </el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="formVisible" :title="isEdit ? '编辑会员' : '新建会员'" width="640px">
      <el-form :model="form" label-width="120px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="* 会员姓名" required>
              <el-input v-model="form.name" placeholder="请输入会员姓名" maxlength="20" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="* 会员手机号" required>
              <el-input v-model="form.phone" placeholder="请输入手机号" maxlength="11" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="微信昵称">
              <el-input v-model="form.wechatName" placeholder="请输入微信昵称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="会员卡号">
              <el-input v-model="form.cardNo" placeholder="系统自动生成，可手动修改" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="* 会员等级" required>
              <el-select v-model="form.level" style="width: 100%">
                <el-option
                  v-for="lv in levelConfig.sortedLevels"
                  :key="lv.key"
                  :label="lv.name"
                  :value="lv.name"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="状态">
              <el-radio-group v-model="form.status">
                <el-radio :value="1">正常</el-radio>
                <el-radio :value="0">禁用</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="性别">
              <el-radio-group v-model="form.gender">
                <el-radio value="男">男</el-radio>
                <el-radio value="女">女</el-radio>
                <el-radio value="保密">保密</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="生日">
              <el-date-picker v-model="form.birthday" type="date" placeholder="请选择生日" style="width: 100%" value-format="YYYY-MM-DD" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="推荐人">
              <el-select v-model="form.guide" style="width: 100%" filterable>
                <el-option label="张伟" value="张伟" />
                <el-option label="李娜" value="李娜" />
                <el-option label="王芳" value="王芳" />
                <el-option label="刘强" value="刘强" />
                <el-option label="陈静" value="陈静" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="注册来源商业体" required>
              <el-select v-model="form.commercialId" style="width: 100%" filterable placeholder="请选择商业体">
                <el-option
                  v-for="c in orgStore.commercialList"
                  :key="c.fullId"
                  :value="c.fullId"
                  :label="c.name"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="注册门店（选填）">
              <el-select
                v-model="form.storeId"
                style="width: 100%"
                filterable
                clearable
                :disabled="!form.commercialId"
                :placeholder="form.commercialId ? '不选则只定位到商业体' : '请先选商业体'"
              >
                <el-option
                  v-for="s in orgStore.flatStoreList.filter(st => form.commercialId ? st.commercial === form.commercialId.split('-')[1] : false)"
                  :key="s.id"
                  :value="s.id"
                  :label="s.name"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="原注册来源（兜底）">
              <el-input v-model="form.registerSource" placeholder="历史兼容文本（选填）" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="邮寄省">
              <el-input v-model="form.mailProvince" placeholder="省" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="邮寄市">
              <el-input v-model="form.mailCity" placeholder="市" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="邮寄区">
              <el-input v-model="form.mailDistrict" placeholder="区" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="详细地址">
          <el-input v-model="form.mailDetail" placeholder="请输入详细地址" />
        </el-form-item>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="标签">
              <el-checkbox-group v-model="form.tags">
                <el-checkbox
                  v-for="t in availableTags"
                  :key="t"
                  :value="t"
                >{{ t }}</el-checkbox>
                <span v-if="availableTags.length === 0" style="color: #c0c4cc; font-size: 12px;">
                  暂无标签，请先到「标签库」创建
                </span>
              </el-checkbox-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="备注">
          <el-input v-model="form.remark" type="textarea" :rows="3" placeholder="请输入备注信息" maxlength="200" show-word-limit />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="formVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="importVisible" title="导入会员" width="500px">
      <div class="import-info">
        <p>请下载导入模板，填写会员数据后上传</p>
        <el-button type="success" @click="downloadTemplate">下载导入模板</el-button>
      </div>
      <div class="upload-area">
        <el-upload
          class="upload-demo"
          action="#"
          :auto-upload="false"
          :on-change="handleFileChange"
          :show-file-list="false"
          accept=".xlsx,.xls,.csv"
        >
          <el-button type="primary">选择文件</el-button>
        </el-upload>
        <div v-if="importFile" class="file-info">
          <span>{{ importFile.name }}</span>
          <el-button type="text" @click="importFile = null">移除</el-button>
        </div>
      </div>
      <el-form :model="importForm" label-width="120px" style="margin-top: 20px">
        <el-form-item label="导入模式">
          <el-radio-group v-model="importForm.mode">
            <el-radio value="add">追加导入</el-radio>
            <el-radio value="replace">覆盖导入</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="重复数据处理">
          <el-select v-model="importForm.duplicate" style="width: 200px">
            <el-option label="跳过重复" value="skip" />
            <el-option label="覆盖更新" value="update" />
            <el-option label="全部导入" value="all" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="importVisible = false">取消</el-button>
        <el-button type="primary" @click="handleImportSubmit">确定导入</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import api from '@/utils/api'
import { useQueryFilter } from '@/stores/queryFilter'
import { useLevelConfigStore, type LevelItem } from '@/stores/levelConfig'
import { useOrgStore } from '@/stores/org'
import { formatSourceText, shortNodeLabel } from '@/utils/formatSource'

const route = useRoute()
const router = useRouter()
const queryFilter = useQueryFilter()
const levelConfig = useLevelConfigStore()
const orgStore = useOrgStore()

/** 组合展示：商业体·门店 */
function renderSource(row: { commercialId?: string; storeId?: string; registerSource?: string }): string {
  const commercial = row.commercialId ? orgStore.getById(row.commercialId) : undefined
  const store = row.storeId ? orgStore.getById(row.storeId) : undefined
  const commercialName = commercial ? shortNodeLabel(commercial.label, 'commercial') : undefined
  const storeName = store ? shortNodeLabel(store.label, 'store') : undefined
  return formatSourceText({ commercialName, storeName }, row.registerSource)
}

/** 旧版 mock 数据等级名 → 新版等级配置名 兼容映射 */
const LEVEL_ALIAS: Record<string, string> = {
  '黄金会员': '金卡会员',
  '白银会员': '银卡会员',
  '黑卡会员': '钻石会员', // 旧"黑卡"→默认归入最顶级钻石
}
function normalizeLevelName(name: string): string {
  return LEVEL_ALIAS[name] || name
}

/** 根据旧等级名 + 等级配置，反推一个合理的累计消费金额（首次 mock 注入用） */
function estimateTotalAmountByLevel(oldLevel: string): number {
  const alias = normalizeLevelName(oldLevel)
  const sorted = levelConfig.sortedLevels
  if (sorted.length === 0) return 0
  const lv = sorted.find(l => l.name === alias) || sorted[0]
  const idx = sorted.indexOf(lv)
  const base = lv.minAmount
  // 下一级阈值（顶级则往上浮动 30%）
  const nextLv = sorted[idx + 1]
  const top = nextLv
    ? Math.max(base + 500, Math.min(nextLv.minAmount - 1, base + 8000))
    : base + Math.max(10000, Math.floor(base * 0.3) + 5000)
  // 给一个基于会员索引的确定性值（避免每次刷新都变）
  const seed = (oldLevel.charCodeAt(0) + oldLevel.charCodeAt(oldLevel.length - 1)) * 17
  return Math.floor(base + (seed % Math.max(top - base, 1)))
}

/**
 * 根据累计消费金额动态算等级相关字段
 * 返回 level / color / progress / nextLevelName / gap / isTop
 */
function computeLevelInfo(totalAmount: number) {
  const result = levelConfig.getLevelByAmount(totalAmount)
  const sorted = levelConfig.sortedLevels
  // 进度 = (totalAmount - 当前阈值) / (下一阈值 - 当前阈值)，顶级则 100
  let progress = 100
  if (!result.isTop && result.nextThreshold) {
    const span = result.nextThreshold - result.currentThreshold
    progress = span > 0
      ? Math.min(100, Math.max(5, Math.round(((totalAmount - result.currentThreshold) / span) * 100)))
      : 100
  }
  return {
    level: result.level.name,
    levelColor: result.level.color,
    levelKey: result.level.key,
    levelThreshold: result.level.minAmount,
    nextLevelName: result.nextLevel ? result.nextLevel.name : null,
    nextLevelThreshold: result.nextThreshold,
    gap: result.gap,
    isTop: result.isTop,
    progress,
  }
}

/** 当前有效的会员标签（从 LabelLibrary localStorage 持久化读取）—— 页面刷新时同步最新标签 */
const DEFAULT_LABEL_FALLBACK = [
  '高价值', '活跃', '新会员', '沉睡', 'VIP', '【813】活动参与',
  '钻石级客户', '沉睡唤醒候选', '高频到店客户', '高消费潜力',
]
const currentLabelNames = computed<string[]>(() => {
  const keys = ['lw_manual_tags', 'lw_model_tags', 'lw_manual_groups', 'lw_model_groups', 'lw_group_groups']
  const names = new Set<string>()
  for (const k of keys) {
    try {
      const raw = localStorage.getItem(k)
      if (!raw) continue
      const arr = JSON.parse(raw)
      if (Array.isArray(arr)) {
        for (const item of arr) {
          if (typeof item === 'string') { names.add(item); continue }
          if (item?.name) names.add(item.name)
          if (item?.tags && Array.isArray(item.tags)) {
            for (const t of item.tags) {
              if (typeof t === 'string') names.add(t)
              else if (t?.name) names.add(t.name)
            }
          }
        }
      }
    } catch { /* ignore */ }
  }
  // fallback：LabelLibrary localStorage 全空时（用户还没打开过标签库），返回默认标签
  if (names.size === 0) {
    for (const n of DEFAULT_LABEL_FALLBACK) names.add(n)
  }
  return Array.from(names)
})

/** 表单和表格共用：去重排序后的标签数组（v-for 渲染用） */
const availableTags = computed<string[]>(() =>
  [...currentLabelNames.value].sort((a, b) => a.localeCompare(b))
)

/** localStorage storage 事件 —— 监听 LabelLibrary 改标签后自动刷新 currentLabelNames 依赖的 computed */
const LABEL_LS_KEYS = ['lw_manual_tags', 'lw_model_tags', 'lw_manual_groups', 'lw_model_groups', 'lw_group_groups']
function handleStorageEvent(e: StorageEvent) {
  if (e.key && LABEL_LS_KEYS.includes(e.key)) {
    // computed 本身就是从 localStorage 读的，storage 事件触发时 computed 会自动重新求值
    // 这里只弹一个轻量提示告诉运营标签已更新
    console.log('[CustomerList] 标签库已更新，availableTags 自动刷新')
  }
}

const filterBecomeTime = ref<any[]>([])
const filterCardTime = ref<any[]>([])
const filterFirstLoginTime = ref<any[]>([])
const filterWechatName = ref('')
const filterPhone = ref('')
const filterCommercialId = ref('')

const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)
const loading = ref(false)

interface CustomerItem {
  id: number
  name: string
  wechatName: string
  phone: string
  cardNo: string
  /** 当前等级名（由 totalAmount 动态计算覆盖旧值） */
  level: string
  status: number
  points: number
  becomeTime: string
  cardTime: string
  firstLoginTime: string
  gender: string
  birthday: string
  guide: string
  tags: string[]
  remark: string
  age?: number
  address?: string
  /** 注册来源-商业体ID（关联 org store，如 'org-kaide'） */
  commercialId?: string
  /** 注册来源-门店ID（选填；为空表示只定位到商业体） */
  storeId?: string
  /** 兼容历史纯文本注册来源，commercialId 为空时作兜底展示 */
  registerSource?: string
  mailProvince?: string
  mailCity?: string
  mailDistrict?: string
  mailDetail?: string
  // ==== 累计消费（等级动态计算基础） ====
  totalAmount: number
  // ==== 等级动态计算结果 ====
  levelKey?: string
  levelThreshold?: number
  levelColor?: string
  levelExpireTime?: string
  downgradeTarget?: string
  // ==== 进度（兼容旧字段名） ====
  levelCode?: string
  levelNo?: number
  growthValue?: number
  totalGrowth?: number
  progress?: number
  nextLevelName?: string
  nextLevelThreshold?: number
  gapToNext?: number
  isTop?: boolean
}

const tableData = ref<CustomerItem[]>([])

const selectedRows = ref<CustomerItem[]>([])

const filteredTableData = computed(() => tableData.value)

const detailVisible = ref(false)
const currentRow = ref<CustomerItem>()

const formVisible = ref(false)
const isEdit = ref(false)
const form = reactive({
  name: '',
  wechatName: '',
  phone: '',
  cardNo: '',
  level: '',
  status: 1,
  gender: '男',
  birthday: '',
  guide: '',
  tags: [] as string[],
  remark: '',
  commercialId: '',
  storeId: '',
  registerSource: '',
  mailProvince: '',
  mailCity: '',
  mailDistrict: '',
  mailDetail: '',
})

const importVisible = ref(false)
const importFile = ref<File | null>(null)
const importForm = reactive({
  mode: 'add',
  duplicate: 'skip',
})

/** 旧版 levelType 映射（兼容 el-tag type），优先从 levelConfig 读颜色 */
function levelType(level: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' | undefined {
  const lv = levelConfig.getByName(normalizeLevelName(level))
  if (lv?.key === 'diamond') return 'danger'
  if (lv?.key === 'gold') return 'warning'
  if (lv?.key === 'silver') return undefined
  return 'info'
}

/** 从 levelConfig 读取该等级的主题色（渐变字符串，直接用于 tag/进度条 background） */
function levelThemeOf(level: string): string {
  const lv = levelConfig.getByName(normalizeLevelName(level))
  return lv?.color || '#409eff'
}

function mapMember(item: any): CustomerItem {
  // 反推 totalAmount：优先用接口字段，没有则根据旧等级名估算
  const totalAmount: number =
    typeof item.totalAmount === 'number'
      ? item.totalAmount
      : parseInt(String(item.totalAmount || '0'), 10) || estimateTotalAmountByLevel(item.level || '普通会员')

  // 等级动态计算
  const info = computeLevelInfo(totalAmount)

  return {
    id: item.id,
    name: item.name,
    wechatName: item.wechatName,
    phone: item.phone,
    cardNo: item.cardNo,
    level: info.level,                // 覆盖旧 level —— 动态算的为准
    status: item.status === 'enabled' ? 1 : 0,
    points: item.points,
    becomeTime: item.becomeTime,
    cardTime: item.cardTime,
    firstLoginTime: item.firstLoginTime,
    gender: item.gender,
    birthday: item.birthday,
    guide: item.guide,
    tags: item.tags
      ? (Array.isArray(item.tags)
          ? item.tags
          : String(item.tags).split(',').map((t: string) => t.trim()).filter((t: string) => t))
      : [],
    remark: item.remark,
    commercialId: item.commercialId,
    storeId: item.storeId,
    registerSource: item.registerSource,
    mailProvince: item.mailProvince,
    mailCity: item.mailCity,
    mailDistrict: item.mailDistrict,
    mailDetail: item.mailDetail,
    // ==== 累计消费 ====
    totalAmount,
    // ==== 等级动态计算 ====
    levelKey: info.levelKey,
    levelThreshold: info.levelThreshold,
    levelColor: info.levelColor,
    nextLevelName: info.nextLevelName || undefined,
    nextLevelThreshold: info.nextLevelThreshold || undefined,
    gapToNext: info.gap,
    isTop: info.isTop,
    progress: info.progress,
    // 兼容旧字段
    growthValue: item.growthValue ?? item.growth_points ?? Math.floor(totalAmount / 10),
    totalGrowth: item.totalGrowth ?? Math.floor(totalAmount / 10),
    levelCode: info.levelKey.toUpperCase(),
    levelNo: levelConfig.sortedLevels.findIndex(l => l.key === info.levelKey) + 1,
    levelExpireTime: item.levelExpireTime,
    downgradeTarget: item.downgradeTarget,
  }
}

/** 重新对现有 tableData 全量动态算等级（levelConfig 变更时用） */
function recomputeAllLevels() {
  tableData.value = tableData.value.map(row => {
    const info = computeLevelInfo(row.totalAmount)
    return {
      ...row,
      level: info.level,
      levelKey: info.levelKey,
      levelThreshold: info.levelThreshold,
      levelColor: info.levelColor,
      nextLevelName: info.nextLevelName || undefined,
      nextLevelThreshold: info.nextLevelThreshold || undefined,
      gapToNext: info.gap,
      isTop: info.isTop,
      progress: info.progress,
      levelCode: (info.levelKey || '').toUpperCase(),
      levelNo: levelConfig.sortedLevels.findIndex(l => l.key === info.levelKey) + 1,
    }
  })
}

// 监听 levelConfig 等级配置变化 → 自动全量重算所有会员等级标签
watch(
  () => levelConfig.sortedLevels.map(l => l.name + ':' + l.minAmount),
  () => {
    if (tableData.value.length > 0) {
      recomputeAllLevels()
    }
  },
  { deep: true }
)

async function fetchData() {
  loading.value = true
  try {
    const res: any = await api.get('/v1/member/list')
    let list: CustomerItem[] = (res?.list || []).map(mapMember)
    total.value = res?.total || 0

    if (filterWechatName.value) list = list.filter(item => item.wechatName.includes(filterWechatName.value))
    if (filterPhone.value) list = list.filter(item => item.phone.includes(filterPhone.value))
    if (filterCommercialId.value) list = list.filter(item => item.commercialId === filterCommercialId.value)
    if (filterBecomeTime.value && filterBecomeTime.value.length === 2) {
      const [start, end] = filterBecomeTime.value
      list = list.filter(item => {
        const t = item.becomeTime.slice(0, 10)
        return t >= start && t <= end
      })
    }
    if (filterCardTime.value && filterCardTime.value.length === 2) {
      const [start, end] = filterCardTime.value
      list = list.filter(item => {
        if (!item.cardTime) return false
        const t = item.cardTime.slice(0, 10)
        return t >= start && t <= end
      })
    }
    if (filterFirstLoginTime.value && filterFirstLoginTime.value.length === 2) {
      const [start, end] = filterFirstLoginTime.value
      list = list.filter(item => {
        const t = item.firstLoginTime.slice(0, 10)
        return t >= start && t <= end
      })
    }
    tableData.value = list
  } catch (e: any) {
    ElMessage.error(e.message || '获取会员数据失败')
  } finally {
    loading.value = false
  }
}

function handleFilter() {
  fetchData()
}

function handleReset() {
  filterBecomeTime.value = []
  filterCardTime.value = []
  filterFirstLoginTime.value = []
  filterWechatName.value = ''
  filterPhone.value = ''
  fetchData()
}

function handlePageChange() {
  fetchData()
}

function handleSelectionChange(rows: CustomerItem[]) {
  selectedRows.value = rows
}

function handleImport() {
  importFile.value = null
  importForm.mode = 'add'
  importForm.duplicate = 'skip'
  importVisible.value = true
}

function handleViewExportHistory() {
  ElMessage.success('查看导出历史功能已触发')
}

function handleBatchExport() {
  ElMessage.success('正在批量导出会员数据')
}

function handleView(row: CustomerItem) {
  currentRow.value = row
  detailVisible.value = true
}

function handleCreate() {
  isEdit.value = false
  currentRow.value = undefined
  form.name = ''
  form.wechatName = ''
  form.phone = ''
  form.cardNo = ''
  form.level = ''
  form.status = 1
  form.gender = '男'
  form.birthday = ''
  form.guide = ''
  form.tags = []
  form.remark = ''
  form.commercialId = ''
  form.storeId = ''
  form.registerSource = ''
  form.mailProvince = ''
  form.mailCity = ''
  form.mailDistrict = ''
  form.mailDetail = ''
  formVisible.value = true
}

function handleEdit(row: CustomerItem) {
  isEdit.value = true
  currentRow.value = row
  form.name = row.name
  form.wechatName = row.wechatName
  form.phone = row.phone
  form.cardNo = row.cardNo
  form.level = row.level
  form.status = row.status
  form.gender = row.gender
  form.birthday = row.birthday
  form.guide = row.guide
  form.tags = [...row.tags]
  form.remark = row.remark
  form.commercialId = row.commercialId || ''
  form.storeId = row.storeId || ''
  form.registerSource = row.registerSource || ''
  form.mailProvince = row.mailProvince || ''
  form.mailCity = row.mailCity || ''
  form.mailDistrict = row.mailDistrict || ''
  form.mailDetail = row.mailDetail || ''
  formVisible.value = true
}

async function handleSubmit() {
  if (!form.name.trim()) { ElMessage.warning('请输入会员姓名'); return }
  if (!form.phone.trim()) { ElMessage.warning('请输入会员手机号'); return }
  if (!/^1\d{10}$/.test(form.phone)) { ElMessage.warning('手机号格式不正确'); return }
  if (!form.level) { ElMessage.warning('请选择会员等级'); return }

  const payload = {
    name: form.name,
    wechatName: form.wechatName,
    phone: form.phone,
    cardNo: form.cardNo,
    level: form.level,
    status: form.status === 1 ? 'enabled' : 'disabled',
    gender: form.gender,
    birthday: form.birthday,
    guide: form.guide,
    tags: form.tags.join(','),
    remark: form.remark,
    commercialId: form.commercialId || undefined,
    storeId: form.storeId || undefined,
    registerSource: form.registerSource,
    mailProvince: form.mailProvince,
    mailCity: form.mailCity,
    mailDistrict: form.mailDistrict,
    mailDetail: form.mailDetail,
  }

  try {
    if (isEdit.value && currentRow.value) {
      await api.put('/v1/member/list/' + currentRow.value.id, payload)
      ElMessage.success('编辑成功')
    } else {
      await api.post('/v1/member/list', payload)
      ElMessage.success('创建成功')
    }
    formVisible.value = false
    fetchData()
  } catch (e: any) {
    ElMessage.error(e.message || '操作失败')
  }
}

async function handleToggleStatus(row: CustomerItem) {
  const action = row.status === 1 ? '禁用' : '启用'
  try {
    await ElMessageBox.confirm(`确认${action}会员【${row.name}】吗?`, '提示', { type: 'warning' })
  } catch {
    return
  }
  try {
    await api.put('/v1/member/list/' + row.id, { status: row.status === 1 ? 'disabled' : 'enabled' })
    row.status = row.status === 1 ? 0 : 1
    ElMessage.success(`${action}成功`)
  } catch (e: any) {
    ElMessage.error(e.message || `${action}失败`)
  }
}

/** 跳转到标签管理页（LabelLibrary），可选预置当前标签名到搜索关键词 */
function goTagManage(presetTag?: string) {
  detailVisible.value = false
  const query: Record<string, string> = {}
  if (presetTag) {
    query.keyword = presetTag
  }
  router.push({ path: '/customer/tag-manage', query })
}

function downloadTemplate() {
  ElMessage.success('模板下载成功')
}

function handleFileChange(file: any) {
  importFile.value = file.raw
}

function handleImportSubmit() {
  if (!importFile.value) { ElMessage.warning('请选择导入文件'); return }
  ElMessage.success(`成功导入会员数据，共${Math.floor(Math.random() * 20) + 5}条记录`)
  importVisible.value = false
}

onMounted(() => {
  // === 从 Dashboard 跳转过来时，自动应用筛选 ===
  const filters = queryFilter.isFrom('welcome/dashboard') ? queryFilter.state.filters : {}
  const q = { ...route.query, ...filters }

  // 注册时间（本月新增 / 时间范围）
  if (q.registerStart && q.registerEnd) {
    filterBecomeTime.value = [q.registerStart, q.registerEnd] as any
  } else if (q.registerScope === 'today') {
    const today = new Date()
    const s = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
    filterBecomeTime.value = [s, s] as any
  }

  // 活跃会员标签（通过首次登录时间近30天近似筛选）
  if (q.activeTag === 'active') {
    const end = new Date()
    const start = new Date()
    start.setDate(start.getDate() - 30)
    const fmt = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    filterFirstLoginTime.value = [fmt(start), fmt(end)] as any
  }

  // 商业体下钻
  if (q.commercialId) {
    filterCommercialId.value = String(q.commercialId)
  }

  // 读走后清理 store
  if (queryFilter.isFrom('welcome/dashboard')) queryFilter.clear()

  // 监听同源其他页面的标签变更（LabelLibrary 改标签时本页自动感知）
  window.addEventListener('storage', handleStorageEvent)

  fetchData()
})

onUnmounted(() => {
  window.removeEventListener('storage', handleStorageEvent)
})
</script>

<style scoped lang="scss">
.page-container {
  padding: 20px;
}

.filter-bar {
  background: #fff;
  padding: 16px 16px 0;
  margin-bottom: 16px;
  border-radius: 4px;
}

.action-bar {
  margin-bottom: 16px;
}

.export-bar {
  margin-bottom: 16px;
  display: flex;
  justify-content: flex-end;
}

.export-right {
  display: flex;
  align-items: center;
}

.pagination-wrapper {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}

.import-info {
  padding: 20px;
  text-align: center;
  background: #f5f7fa;
  border-radius: 4px;
}

.upload-area {
  margin-top: 20px;
}

.file-info {
  margin-top: 10px;
  padding: 10px;
  background: #f5f7fa;
  border-radius: 4px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.member-tag-clickable {
  cursor: pointer;
  transition: transform 0.15s, box-shadow 0.15s;
}
.member-tag-clickable:hover {
  transform: translateY(-1px);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
}
</style>
