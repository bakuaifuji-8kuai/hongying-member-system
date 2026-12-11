/**
 * 全局帮助按钮组件 —— 问号图标 + 点击弹窗显示页面功能说明
 * 用法：在 Layout 里全局引入，所有页面自动拥有
 */
<template>
  <el-tooltip content="功能说明" placement="bottom">
    <el-button
      class="help-btn"
      circle
      size="small"
      @click="openHelp"
    >
      <el-icon :size="16"><QuestionFilled /></el-icon>
    </el-button>
  </el-tooltip>

  <el-dialog
    v-model="visible"
    :title="help?.title || '功能说明（开发中）'"
    width="720px"
    top="6vh"
    destroy-on-close
    append-to-body
    modal-class="help-dialog-mask"
    class="help-dialog"
  >
    <div class="help-content" v-if="help">
      <!-- 功能概述 -->
      <div class="help-section">
        <div class="section-title"><el-icon><InfoFilled /></el-icon> 功能概述</div>
        <div class="section-body overview">{{ help.overview }}</div>
      </div>

      <!-- 操作步骤 -->
      <div class="help-section" v-if="help.operations?.length">
        <div class="section-title"><el-icon><List /></el-icon> 操作步骤</div>
        <el-steps direction="vertical" :active="help.operations.length" :process-status="'success'" :finish-status="'success'">
          <el-step
            v-for="(op, idx) in help.operations"
            :key="idx"
            :title="op.step"
            :description="op.detail"
          />
        </el-steps>
      </div>

      <!-- 数据流转 -->
      <div class="help-section" v-if="help.dataFlow?.length">
        <div class="section-title"><el-icon><Connection /></el-icon> 数据流转</div>
        <div class="flow-list">
          <div v-for="(flow, idx) in help.dataFlow" :key="idx" class="flow-item">
            <el-tag size="small" type="info">{{ flow.from }}</el-tag>
            <el-icon class="flow-arrow"><ArrowRight /></el-icon>
            <el-tag size="small" type="success">{{ flow.to }}</el-tag>
            <span class="flow-note" v-if="flow.note">（{{ flow.note }}）</span>
          </div>
        </div>
      </div>

      <!-- 取数逻辑 -->
      <div class="help-section" v-if="help.dataSource?.length">
        <div class="section-title"><el-icon><DataLine /></el-icon> 取数逻辑</div>
        <el-table :data="help.dataSource" size="small" border>
          <el-table-column prop="field" label="字段/数据" width="180" />
          <el-table-column prop="source" label="数据来源" />
          <el-table-column prop="note" label="备注" v-if="help.dataSource.some(d => d.note)" />
        </el-table>
      </div>

      <!-- 无帮助内容 -->
      <el-empty v-if="!help.operations?.length && !help.dataFlow?.length && !help.dataSource?.length" description="该页面帮助内容待补充" :image-size="80" />
    </div>

    <!-- help 为 null 时显示（不该发生，但兜底） -->
    <div v-else class="help-content">
      <el-alert type="warning" :closable="false" title="该页面暂无功能说明">
        <template #default>
          当前页面路径：<code style="background:#f5f7fa;padding:2px 6px;border-radius:3px">{{ route.path }}</code><br />
          如需要补充该页面的详细操作说明，请联系开发同学在 <code>helpContent.ts</code> 中添加对应条目。
        </template>
      </el-alert>
    </div>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { QuestionFilled, InfoFilled, List, Connection, ArrowRight, DataLine } from '@element-plus/icons-vue'
import { getHelpContent, type HelpContent } from '@/config/helpContent'

const route = useRoute()
const visible = ref(false)

const help = computed<HelpContent | null>(() => {
  const path = route.path
  const r = getHelpContent(path)
  console.log('[HelpButton DEBUG] path=', path, ' → help=', r ? `{title:${r.title}}` : 'NULL (BUG!)')
  return r
})

function openHelp() {
  visible.value = true
}
</script>

<style scoped lang="scss">
.help-btn {
  background: #ecf5ff;
  color: #409eff;
  border: 1px solid #d9ecff;
  &:hover {
    background: #409eff;
    color: #fff;
  }
}

.help-content {
  max-height: 70vh;
  overflow-y: auto;
}

.help-section {
  margin-bottom: 20px;
  &:last-child { margin-bottom: 0; }
}

.section-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
  font-size: 15px;
  color: #303133;
  margin-bottom: 10px;
  padding-bottom: 6px;
  border-bottom: 1px solid #ebeef5;
}

.section-body {
  font-size: 14px;
  color: #606266;
  line-height: 1.7;
}

.overview {
  background: #f5f7fa;
  padding: 12px 16px;
  border-radius: 6px;
}

.flow-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.flow-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
}

.flow-arrow {
  color: #909399;
}

.flow-note {
  color: #909399;
  font-size: 12px;
}
</style>
