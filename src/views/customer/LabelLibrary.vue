<template>
  <div class="page-container label-library">
    <!-- ============ 顶部工具栏 ============ -->
    <div class="top-bar">
      <div class="top-left">
        <el-radio-group v-model="activeTab" class="tab-group">
          <el-radio-button value="manual">手工标签</el-radio-button>
          <el-radio-button value="model">模型标签</el-radio-button>
          <el-radio-button value="group">会员群标签</el-radio-button>
        </el-radio-group>
      </div>
      <div class="top-right">
        <el-button
          v-if="activeTab !== 'group'"
          :type="currentView === 'card' ? 'primary' : 'default'"
          plain
          size="small"
          @click="currentView = 'card'"
        >
          卡片视图
        </el-button>
        <el-button
          v-if="activeTab !== 'group'"
          :type="currentView === 'group' ? 'primary' : 'default'"
          plain
          size="small"
          @click="currentView = 'group'"
        >
          标签组视图
        </el-button>
      </div>
    </div>

    <!-- ============ 统计卡片（仅单标签/卡片视图） ============ -->
    <div v-if="activeTab !== 'group' && currentView === 'card'" class="stat-cards">
      <div class="stat-card stat-blue">
        <div class="stat-num">{{ manualLabels.length }}</div>
        <div class="stat-label">手工标签数</div>
      </div>
      <div class="stat-card stat-green">
        <div class="stat-num">{{ modelLabels.length }}</div>
        <div class="stat-label">模型标签数</div>
      </div>
      <div class="stat-card stat-purple">
        <div class="stat-num">{{ manualLabels.length + modelLabels.length }}</div>
        <div class="stat-label">标签总数</div>
      </div>
      <div class="stat-card stat-orange">
        <div class="stat-num">{{ totalMemberCount }}</div>
        <div class="stat-label">已打标会员数</div>
      </div>
    </div>

    <!-- ============ 筛选条（卡片视图） ============ -->
    <div v-if="activeTab !== 'group' && currentView === 'card'" class="filter-bar-card">
      <el-button type="primary" @click="handleAddTag">
        <el-icon><component :is="'Plus'" /></el-icon>
        新建标签
      </el-button>
      <el-input
        v-model="filterKeyword"
        placeholder="搜索标签名称"
        clearable
        style="width: 200px"
        @input="updateFilteredLabels"
      />
      <el-select
        v-model="filterCategory"
        placeholder="全部分类"
        clearable
        style="width: 160px"
        @change="updateFilteredLabels"
      >
        <el-option v-for="c in CATEGORY_OPTIONS" :key="c" :label="c" :value="c" />
      </el-select>
    </div>

    <!-- ============ 卡片网格视图 ============ -->
    <div v-if="activeTab !== 'group' && currentView === 'card'" class="card-grid">
      <div
        v-for="tag in filteredLabels"
        :key="tag.id"
        class="tag-card"
      >
        <div class="tag-card-head">
          <el-tag
            :color="TAG_COLOR_MAP[tag.color] || '#6366f1'"
            :style="{ backgroundColor: TAG_COLOR_MAP[tag.color] || '#6366f1', border: 'none', color: '#fff' }"
            effect="dark"
            round
            size="large"
          >{{ tag.name }}</el-tag>
          <el-tag
            :type="tag.type === 'manual' ? 'info' : 'success'"
            size="small"
            effect="plain"
            round
          >{{ tag.type === 'manual' ? '手工' : '模型' }}</el-tag>
        </div>
        <div class="tag-card-info">
          <div class="info-row">
            <span class="info-label">标签分类：</span>
            <span>{{ tag.category }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">已打标会员：</span>
            <span class="member-count">{{ tag.memberCount.toLocaleString() }} 人</span>
          </div>
          <div class="info-row">
            <span class="info-label">创建时间：</span>
            <span>{{ tag.createTime }}</span>
          </div>
        </div>
        <div class="tag-card-rule">
          {{ tag.rule || '暂无规则描述' }}
        </div>
        <div class="tag-card-actions">
          <el-button type="primary" link size="small" @click="handleEditTag(tag)">编辑</el-button>
          <el-button type="success" link size="small" @click="handleViewMembers(tag)">查看会员</el-button>
          <el-button type="danger" link size="small" @click="handleDeleteTag(tag)">删除</el-button>
        </div>
      </div>

      <div v-if="filteredLabels.length === 0" class="empty-tip">
        暂无标签，点击「新建标签」创建
      </div>
    </div>

    <!-- ============ 标签组视图（表格，原有 + 新增） ============ -->
    <div v-else class="table-wrap">
      <div class="filter-bar-table">
        <div style="display: flex; gap: 12px; align-items: center;">
          <el-input
            v-model="filterKeyword"
            placeholder="搜索标签组名称"
            clearable
            style="width: 200px"
          />
          <el-select v-model="filterCategory" placeholder="全部分类" clearable style="width: 160px">
            <el-option v-for="c in CATEGORY_OPTIONS" :key="c" :label="c" :value="c" />
          </el-select>
        </div>
        <el-button type="primary" @click="handleAddGroup">
          <el-icon><component :is="'Plus'" /></el-icon>
          添加标签组
        </el-button>
      </div>

      <el-table :data="filteredLabelGroups" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column label="标签组名称" min-width="180">
          <template #default="{ row }">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span
                style="width: 10px; height: 10px; border-radius: 50%; display: inline-block; flex-shrink: 0;"
                :style="{ background: TAG_COLOR_MAP[row.themeColor] || TAG_COLOR_MAP.gray }"
              />
              <span style="font-weight: 600;">{{ row.groupName }}</span>
            </div>
            <div v-if="row.description" style="font-size: 12px; color: #909399; margin-top: 2px;">
              {{ row.description }}
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="category" label="标签分类" width="120">
          <template #default="{ row }">
            <el-tag size="small" :color="TAG_COLOR_MAP[row.themeColor]" effect="plain">
              {{ row.category || '-' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="标签数" width="80" align="center">
          <template #default="{ row }">
            <el-tag :type="row.tags.length > 10 ? 'danger' : row.tags.length > 5 ? 'warning' : 'info'" size="small">
              {{ row.tagCount }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="tags" label="标签列表" min-width="320">
          <template #default="{ row }">
            <el-tag
              v-for="(tag, idx) in row.tags"
              :key="idx"
              size="small"
              effect="light"
              :color="TAG_COLOR_MAP[tag.color || row.themeColor]"
              style="margin-right: 4px; margin-bottom: 4px;"
            >{{ tag.name }}</el-tag>
            <span v-if="row.tags.length === 0" style="color: #c0c4cc; font-size: 12px;">无标签</span>
          </template>
        </el-table-column>
        <el-table-column label="命中会员" width="110" align="right">
          <template #default="{ row }">
            <span style="color: #6366f1; font-weight: 600;">{{ row.memberCount?.toLocaleString() || 0 }}</span>
            <span style="color: #c0c4cc; font-size: 12px; margin-left: 2px;">人</span>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="160" />
        <el-table-column label="操作" width="180" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleEditGroup(row)">编辑</el-button>
            <el-button type="warning" link size="small" @click="handleAddTagToGroup(row)">添加标签</el-button>
            <el-button type="danger" link size="small" @click="handleDeleteGroup(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- ============ 新建/编辑 单标签 弹窗 ============ -->
    <el-dialog
      v-model="tagDialogVisible"
      :title="isEditTag ? '编辑标签' : '新建标签'"
      width="760px"
      :close-on-click-modal="false"
      destroy-on-close
    >
      <el-form :model="tagForm" label-width="100px" ref="tagFormRef" :rules="tagFormRules">
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="标签名称" prop="name">
              <el-input v-model="tagForm.name" placeholder="请输入标签名称（如：高价值会员）" maxlength="20" show-word-limit />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="标签类型" prop="type">
              <el-radio-group v-model="tagForm.type">
                <el-radio-button value="manual">手工标签</el-radio-button>
                <el-radio-button value="model">模型标签</el-radio-button>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="标签分类" prop="category">
              <el-select v-model="tagForm.category" placeholder="请选择标签分类" style="width: 100%">
                <el-option v-for="c in CATEGORY_OPTIONS" :key="c" :label="c" :value="c" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="标签颜色">
              <el-select v-model="tagForm.color" placeholder="请选择颜色" style="width: 100%">
                <el-option
                  v-for="(c, name) in TAG_COLOR_MAP"
                  :key="name"
                  :label="COLOR_LABEL_MAP[name] || name"
                  :value="name"
                >
                  <span style="display: flex; align-items: center; gap: 6px">
                    <span
                      :style="{ width: 14, height: 14, borderRadius: 3, backgroundColor: c, display: 'inline-block' }"
                    />
                    {{ COLOR_LABEL_MAP[name] }}
                  </span>
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <!-- ============ 模型规则配置（仅模型标签） ============ -->
        <template v-if="tagForm.type === 'model'">
          <el-divider content-position="left">模型规则配置</el-divider>

          <div class="rules-editor">
            <div v-if="tagForm.conditions.length === 0" class="rules-empty">
              暂无筛选条件，点击下方按钮添加
            </div>

            <div
              v-for="(cond, idx) in tagForm.conditions"
              :key="cond.id"
              class="condition-row"
            >
              <div v-if="idx > 0" class="condition-logic">
                <el-radio-group v-model="tagForm.logics[idx - 1]">
                  <el-radio-button value="and">且 (AND)</el-radio-button>
                  <el-radio-button value="or">或 (OR)</el-radio-button>
                </el-radio-group>
              </div>
              <div class="condition-body">
                <el-select
                  v-model="cond.fieldKey"
                  placeholder="筛选条件"
                  style="width: 200px"
                  @change="handleFieldChange(cond)"
                >
                  <el-option-group
                    v-for="group in FIELD_GROUPS"
                    :key="group.groupKey"
                    :label="group.groupLabel"
                  >
                    <el-option
                      v-for="f in group.fields"
                      :key="f.key"
                      :label="f.label"
                      :value="f.key"
                    />
                  </el-option-group>
                </el-select>

                <el-select
                  v-model="cond.op"
                  placeholder="操作符"
                  style="width: 140px"
                  @change="handleOpChange(cond)"
                >
                  <el-option
                    v-for="op in getOpOptions(cond.fieldKey)"
                    :key="op.value"
                    :label="op.label"
                    :value="op.value"
                  />
                </el-select>

                <div class="cond-value-wrap">
                  <!-- 枚举单选 -->
                  <el-select
                    v-if="getFieldMeta(cond.fieldKey)?.valueType === 'enum' && !isListOp(cond.op)"
                    v-model="cond.value"
                    placeholder="请选择"
                    style="width: 180px"
                    clearable
                  >
                    <el-option
                      v-for="v in getFieldOptions(cond.fieldKey)"
                      :key="v"
                      :label="v"
                      :value="v"
                    />
                  </el-select>

                  <!-- 枚举多选 -->
                  <el-select
                    v-else-if="getFieldMeta(cond.fieldKey)?.valueType === 'enum' && isListOp(cond.op)"
                    v-model="cond.value"
                    placeholder="请选择（可多选）"
                    style="width: 240px"
                    multiple
                    collapse-tags
                    collapse-tags-tooltip
                  >
                    <el-option
                      v-for="v in getFieldOptions(cond.fieldKey)"
                      :key="v"
                      :label="v"
                      :value="v"
                    />
                  </el-select>

                  <!-- 数字 -->
                  <el-input-number
                    v-else-if="getFieldMeta(cond.fieldKey)?.valueType === 'number'"
                    v-model="cond.value"
                    :min="0"
                    controls-position="right"
                    style="width: 140px"
                  />

                  <!-- 数字范围 -->
                  <template v-else-if="getFieldMeta(cond.fieldKey)?.valueType === 'number_range'">
                    <el-input-number
                      v-model="cond.valueMin"
                      placeholder="最小值"
                      :min="0"
                      controls-position="right"
                      style="width: 130px"
                    />
                    <span class="range-sep">—</span>
                    <el-input-number
                      v-model="cond.valueMax"
                      placeholder="最大值"
                      :min="0"
                      controls-position="right"
                      style="width: 130px"
                    />
                  </template>

                  <!-- 日期 -->
                  <el-date-picker
                    v-else-if="getFieldMeta(cond.fieldKey)?.valueType === 'date'"
                    v-model="cond.value"
                    type="date"
                    value-format="YYYY-MM-DD"
                    placeholder="选择日期"
                    style="width: 160px"
                  />

                  <!-- 日期范围 -->
                  <el-date-picker
                    v-else-if="getFieldMeta(cond.fieldKey)?.valueType === 'date_range'"
                    v-model="cond.value"
                    type="daterange"
                    range-separator="至"
                    start-placeholder="开始"
                    end-placeholder="结束"
                    value-format="YYYY-MM-DD"
                    style="width: 260px"
                  />

                  <!-- 天数（N天内 / N天未消费） -->
                  <template v-else-if="getFieldMeta(cond.fieldKey)?.valueType === 'days'">
                    <el-input-number
                      v-model="cond.value"
                      :min="1"
                      controls-position="right"
                      style="width: 120px"
                    />
                    <span class="days-suffix">天</span>
                  </template>

                  <!-- 布尔 -->
                  <el-radio-group
                    v-else-if="getFieldMeta(cond.fieldKey)?.valueType === 'boolean'"
                    v-model="cond.value"
                  >
                    <el-radio-button :value="true">是</el-radio-button>
                    <el-radio-button :value="false">否</el-radio-button>
                  </el-radio-group>

                  <!-- 文本 -->
                  <el-input
                    v-else
                    v-model="cond.value"
                    placeholder="请输入"
                    style="width: 180px"
                  />
                </div>

                <el-button
                  type="danger"
                  link
                  size="small"
                  @click="removeCondition(idx)"
                >删除</el-button>
              </div>
            </div>

            <el-button type="primary" plain @click="addCondition" style="margin-top: 12px">
              <el-icon><component :is="'Plus'" /></el-icon>
              添加条件
            </el-button>
          </div>

          <!-- 规则描述自动预览 -->
          <div class="rule-preview">
            <div class="rule-preview-label">规则预览（自动生成）：</div>
            <div class="rule-preview-content">{{ autoRuleDesc || '暂无可生成的规则描述' }}</div>
          </div>

          <el-row :gutter="16" style="margin-top: 12px">
            <el-col :span="12">
              <el-form-item label="更新频率">
                <el-select v-model="tagForm.updateFreq" placeholder="请选择更新频率" style="width: 100%">
                  <el-option label="每小时" value="hourly" />
                  <el-option label="每天（默认）" value="daily" />
                  <el-option label="每周" value="weekly" />
                  <el-option label="每月" value="monthly" />
                  <el-option label="手动触发" value="manual" />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
        </template>

        <el-form-item label="备注">
          <el-input
            v-model="tagForm.remark"
            type="textarea"
            :rows="2"
            placeholder="选填，标签说明"
          />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="tagDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveTag">保存</el-button>
      </template>
    </el-dialog>

    <!-- ============ 标签组 编辑弹窗 ============ -->
    <el-dialog
      v-model="groupDialogVisible"
      :title="isEditGroup ? '编辑标签组' : '添加标签组'"
      width="720px"
      :close-on-click-modal="false"
      destroy-on-close
    >
      <el-form :model="groupForm" :rules="groupFormRules" label-width="100px" ref="groupFormRef">
        <el-row :gutter="16">
          <el-col :span="14">
            <el-form-item label="标签组名称" prop="groupName">
              <el-input v-model="groupForm.groupName" placeholder="请输入标签组名称" maxlength="20" show-word-limit />
            </el-form-item>
          </el-col>
          <el-col :span="10">
            <el-form-item label="标签分类" prop="category">
              <el-select v-model="groupForm.category" placeholder="请选择分类" style="width: 100%">
                <el-option v-for="c in CATEGORY_OPTIONS" :key="c" :label="c" :value="c" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="14">
            <el-form-item label="标签描述">
              <el-input v-model="groupForm.description" placeholder="简单描述这个标签组的用途（选填）" :rows="2" type="textarea" maxlength="100" show-word-limit />
            </el-form-item>
          </el-col>
          <el-col :span="10">
            <el-form-item label="主题配色">
              <div class="theme-color-picker">
                <el-tooltip
                  v-for="tc in THEME_COLOR_OPTIONS"
                  :key="tc.key"
                  :content="tc.label"
                  placement="top"
                >
                  <span
                    class="theme-dot"
                    :class="{ active: groupForm.themeColor === tc.key }"
                    :style="{ background: tc.hex }"
                    @click="groupForm.themeColor = tc.key"
                  >
                    <el-icon v-if="groupForm.themeColor === tc.key"><Check /></el-icon>
                  </span>
                </el-tooltip>
              </div>
            </el-form-item>
          </el-col>
        </el-row>

        <!-- 标签列表三合一 -->
        <el-form-item label="标签列表" prop="tagsMin">
          <div class="group-tags-wrapper">
            <!-- 已有标签下拉 + 批量输入 -->
            <div class="tags-input-row">
              <el-select
                v-model="groupAddFromExisting"
                placeholder="从已有标签添加"
                clearable
                filterable
                size="default"
                style="width: 220px"
                @change="handleAddExistingTag"
              >
                <el-option
                  v-for="t in currentTabLabels"
                  :key="t.name"
                  :label="t.name"
                  :value="t.name"
                  :disabled="groupForm.tags.some(gt => gt.name === t.name)"
                >
                  <span style="display: inline-flex; align-items: center; gap: 8px; width: 100%;">
                    <span>{{ t.name }}</span>
                    <el-tag
                      size="small"
                      effect="plain"
                      style="margin-left: auto;"
                      :color="t.source === 'manual' ? TAG_COLOR_MAP.blue : TAG_COLOR_MAP.purple"
                    >{{ t.source === 'manual' ? '手工' : '模型' }}</el-tag>
                  </span>
                </el-option>
              </el-select>

              <el-input
                v-model="groupBatchInput"
                placeholder="批量输入：逗号/回车/换行分隔"
                style="flex: 1"
                @keyup.enter="handleBatchAdd"
              >
                <template #append>
                  <el-button @click="handleBatchAdd">批量添加</el-button>
                </template>
              </el-input>

              <el-button @click="groupInputVisible = true; $nextTick(() => groupInputRef?.focus())" v-if="!groupInputVisible">
                + 手动添加
              </el-button>
              <el-input
                v-else
                ref="groupInputRef"
                v-model="groupInputValue"
                placeholder="输入标签名后回车"
                size="small"
                style="width: 160px"
                @keyup.enter="handleManualTagConfirm"
                @blur="handleManualTagConfirm"
              />
            </div>

            <!-- 已有标签展示区 -->
            <div class="tags-display" v-if="groupForm.tags.length > 0">
              <div
                v-for="(tag, idx) in groupForm.tags"
                :key="idx"
                class="group-tag-item"
              >
                <el-tag
                  closable
                  size="small"
                  effect="light"
                  :color="TAG_COLOR_MAP[tag.color || groupForm.themeColor]"
                  @close="groupForm.tags.splice(idx, 1)"
                >
                  {{ tag.name }}
                </el-tag>
                <el-dropdown trigger="click" @command="(cmd) => tag.color = cmd">
                  <el-icon class="tag-color-dot" :style="{ background: TAG_COLOR_MAP[tag.color || groupForm.themeColor] }"></el-icon>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item command="" style="display: flex; align-items: center; gap: 6px;">
                        <span style="width: 10px; height: 10px; border-radius: 50%; background: #ccc; display: inline-block;" />
                        跟随主题
                      </el-dropdown-item>
                      <el-dropdown-item
                        v-for="tc in THEME_COLOR_OPTIONS"
                        :key="tc.key"
                        :command="tc.key"
                        style="display: flex; align-items: center; gap: 6px;"
                      >
                        <span :style="{ width: 10, height: 10, borderRadius: '50%', background: tc.hex, display: 'inline-block' }" />
                        {{ tc.label }}
                      </el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
              </div>
            </div>
            <div v-else class="tags-empty-hint">
              暂无标签，请从上方下拉选择已有标签、批量粘贴或手动输入
            </div>

            <!-- 标签数提示 -->
            <div class="tags-count-hint" v-if="groupForm.tags.length > 0">
              当前共 <b>{{ groupForm.tags.length }}</b> 个标签
            </div>
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="groupDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveGroup">确定</el-button>
      </template>
    </el-dialog>

    <!-- ============ 查看会员 弹窗 ============ -->
    <el-dialog
      v-model="membersDialogVisible"
      :title="'查看会员 — ' + (currentTag?.name || '')"
      width="800px"
    >
      <div class="members-stats">
        符合标签规则的会员共 <b>{{ mockFilteredMembers.length }}</b> 人
      </div>
      <el-table :data="mockFilteredMembers" border stripe max-height="400">
        <el-table-column type="index" label="#" width="60" align="center" />
        <el-table-column prop="name" label="会员姓名" width="110" />
        <el-table-column prop="phone" label="手机号" width="130" />
        <el-table-column prop="level" label="会员等级" width="110">
          <template #default="{ row }">
            <el-tag size="small" :type="row.level === '钻石会员' ? 'danger' : row.level === '黄金会员' ? 'warning' : row.level === '白银会员' ? '' : 'info'">
              {{ row.level }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="points" label="积分余额" width="110" align="right" />
        <el-table-column prop="consumeTotal" label="累计消费" width="120" align="right">
          <template #default="{ row }">¥ {{ row.consumeTotal?.toLocaleString() || 0 }}</template>
        </el-table-column>
        <el-table-column prop="registerTime" label="注册时间" />
      </el-table>
    </el-dialog>
  </div>
</template>
<script setup lang="ts">
import { ref, reactive, computed, nextTick, watch } from 'vue'
import { ElMessage, ElMessageBox, type FormRules } from 'element-plus'
import { Plus, Check } from '@element-plus/icons-vue'

/* ============ 常量：标签分类 ============ */

const CATEGORY_OPTIONS = [
  '价值分层',
  '会员状态',
  '会员等级',
  '会员来源',
  '会员属性',
  '业态偏好',
  '生命周期',
  '消费行为',
  '积分行为',
  '活动参与',
  '其他',
]

/* ============ 常量：标签颜色 ============ */

const TAG_COLOR_MAP: Record<string, string> = {
  blue: '#6366f1',
  green: '#10b981',
  orange: '#f59e0b',
  red: '#ef4444',
  purple: '#8b5cf6',
  pink: '#ec4899',
  teal: '#14b8a6',
  gray: '#64748b',
}

const COLOR_LABEL_MAP: Record<string, string> = {
  blue: '蓝色',
  green: '绿色',
  orange: '橙色',
  red: '红色',
  purple: '紫色',
  pink: '粉色',
  teal: '青色',
  gray: '灰色',
}

const THEME_COLOR_OPTIONS: { key: string; label: string; hex: string }[] = [
  { key: 'blue', label: '蓝色', hex: TAG_COLOR_MAP.blue },
  { key: 'green', label: '绿色', hex: TAG_COLOR_MAP.green },
  { key: 'orange', label: '橙色', hex: TAG_COLOR_MAP.orange },
  { key: 'red', label: '红色', hex: TAG_COLOR_MAP.red },
  { key: 'purple', label: '紫色', hex: TAG_COLOR_MAP.purple },
  { key: 'pink', label: '粉色', hex: TAG_COLOR_MAP.pink },
  { key: 'teal', label: '青色', hex: TAG_COLOR_MAP.teal },
  { key: 'gray', label: '灰色', hex: TAG_COLOR_MAP.gray },
]

/* ============ 常量：筛选字段元数据（7大维度 28 个） ============ */

interface FieldMeta {
  key: string
  label: string
  valueType: 'enum' | 'number' | 'number_range' | 'date' | 'date_range' | 'days' | 'boolean' | 'text'
  options?: string[]
  availableOps: string[]
}

interface FieldGroup {
  groupKey: string
  groupLabel: string
  fields: FieldMeta[]
}

const FIELD_GROUPS: FieldGroup[] = [
  {
    groupKey: 'basic',
    groupLabel: '会员基础属性',
    fields: [
      { key: 'level', label: '会员等级', valueType: 'enum', options: ['普通会员', '白银会员', '黄金会员', '钻石会员', '黑卡会员'], availableOps: ['eq', 'ne', 'in_list', 'not_in_list'] },
      { key: 'status', label: '会员状态', valueType: 'enum', options: ['正常', '冻结', '注销'], availableOps: ['eq', 'ne'] },
      { key: 'gender', label: '性别', valueType: 'enum', options: ['男', '女'], availableOps: ['eq'] },
      { key: 'age_range', label: '年龄段', valueType: 'number_range', availableOps: ['range'] },
      { key: 'business', label: '所属商业体', valueType: 'enum', options: ['洋湖水街', '天心阁古玩城'], availableOps: ['eq', 'ne', 'in_list', 'not_in_list'] },
      { key: 'register_time', label: '注册时间', valueType: 'date', availableOps: ['before', 'after', 'between'] },
    ],
  },
  {
    groupKey: 'consume',
    groupLabel: '消费行为',
    fields: [
      { key: 'consume_total', label: '累计消费总额', valueType: 'number', availableOps: ['gte', 'lte', 'gt', 'lt', 'range'] },
      { key: 'last_consume', label: '最近消费时间', valueType: 'days', availableOps: ['days_within', 'days_since'] },
      { key: 'consume_freq_30', label: '近30天消费次数', valueType: 'number', availableOps: ['gte', 'lte', 'range'] },
      { key: 'avg_price', label: '客单价', valueType: 'number', availableOps: ['gte', 'lte', 'range'] },
      { key: 'consume_business_type', label: '消费业态', valueType: 'enum', options: ['购百', '超市', '餐饮', '娱乐', '服务', '其他'], availableOps: ['in_list', 'not_in_list', 'eq'] },
      { key: 'consume_store', label: '消费门店', valueType: 'enum', options: ['洋湖水街-瑞幸咖啡', '洋湖水街-麦当劳', '洋湖水街-罗森', '天心阁古玩城-茶颜悦色', '天心阁古玩城-永和大王'], availableOps: ['in_list', 'eq'] },
      { key: 'first_consume', label: '首次消费时间', valueType: 'date', availableOps: ['before', 'after', 'between'] },
    ],
  },
  {
    groupKey: 'integral',
    groupLabel: '积分行为',
    fields: [
      { key: 'points_balance', label: '当前积分余额', valueType: 'number', availableOps: ['gte', 'lte', 'gt', 'lt', 'range'] },
      { key: 'points_total_get', label: '累计获得积分', valueType: 'number', availableOps: ['gte', 'lte', 'range'] },
      { key: 'points_total_use', label: '累计消耗积分', valueType: 'number', availableOps: ['gte', 'lte', 'range'] },
      { key: 'points_last_change', label: '最近积分变动时间', valueType: 'days', availableOps: ['days_within', 'days_since'] },
      { key: 'points_expire_soon', label: '积分即将到期', valueType: 'boolean', availableOps: ['is', 'is_not'] },
    ],
  },
  {
    groupKey: 'activity',
    groupLabel: '活动参与',
    fields: [
      { key: 'joined_activity', label: '参与过活动', valueType: 'enum', options: ['【813】洋湖水街中秋团圆季', '【728】天心阁古玩城夏日狂欢', '【618】年中大促', '春节庙会活动', '会员日专属活动'], availableOps: ['in_list', 'not_in_list', 'eq'] },
      { key: 'joined_activity_count', label: '参与活动次数', valueType: 'number', availableOps: ['gte', 'lte', 'range'] },
      { key: 'has_received_coupon', label: '领取过优惠券', valueType: 'boolean', availableOps: ['is', 'is_not'] },
      { key: 'has_used_coupon', label: '使用过优惠券', valueType: 'boolean', availableOps: ['is', 'is_not'] },
    ],
  },
  {
    groupKey: 'tag_cross',
    groupLabel: '标签交叉',
    fields: [
      { key: 'has_tag', label: '已拥有标签', valueType: 'enum', options: ['高价值', '活跃', '新会员', '沉睡', 'VIP', '黄金会员'], availableOps: ['in_list', 'not_in_list'] },
      { key: 'has_not_tag', label: '未拥有标签', valueType: 'enum', options: ['高价值', '活跃', '新会员', '沉睡', 'VIP', '黄金会员'], availableOps: ['in_list'] },
    ],
  },
  {
    groupKey: 'lifecycle',
    groupLabel: '生命周期',
    fields: [
      { key: 'lifecycle_stage', label: '会员生命阶段', valueType: 'enum', options: ['新手期', '成长期', '成熟期', '衰退期', '流失期'], availableOps: ['eq', 'in_list'] },
      { key: 'sleep_days', label: '沉睡天数', valueType: 'number', availableOps: ['gte', 'lte', 'range'] },
    ],
  },
]

/* ============ 操作符定义 ============ */

interface OpDef {
  value: string
  label: string
  // 适用的 valueType （留空=全部可用）
  valueTypes?: string[]
}

const ALL_OPS: OpDef[] = [
  { value: 'eq', label: '等于' },
  { value: 'ne', label: '不等于' },
  { value: 'gt', label: '大于', valueTypes: ['number'] },
  { value: 'lt', label: '小于', valueTypes: ['number'] },
  { value: 'gte', label: '大于等于', valueTypes: ['number'] },
  { value: 'lte', label: '小于等于', valueTypes: ['number'] },
  { value: 'range', label: '在区间内', valueTypes: ['number_range'] },
  { value: 'in_list', label: '包含其中', valueTypes: ['enum'] },
  { value: 'not_in_list', label: '不包含', valueTypes: ['enum'] },
  { value: 'before', label: '早于', valueTypes: ['date'] },
  { value: 'after', label: '晚于', valueTypes: ['date'] },
  { value: 'between', label: '在区间内', valueTypes: ['date', 'date_range'] },
  { value: 'days_within', label: 'N天内', valueTypes: ['days'] },
  { value: 'days_since', label: 'N天未发生', valueTypes: ['days'] },
  { value: 'is', label: '是', valueTypes: ['boolean'] },
  { value: 'is_not', label: '否', valueTypes: ['boolean'] },
  { value: 'empty', label: '为空' },
  { value: 'not_empty', label: '不为空' },
]

const OP_LABEL_MAP: Record<string, string> = Object.fromEntries(ALL_OPS.map(o => [o.value, o.label]))

function getOpOptions(fieldKey: string): OpDef[] {
  const meta = getFieldMeta(fieldKey)
  if (!meta) return ALL_OPS.slice(0, 4)
  return ALL_OPS.filter(op => meta.availableOps.includes(op.value))
}

function getFieldMeta(fieldKey: string): FieldMeta | undefined {
  for (const g of FIELD_GROUPS) {
    const f = g.fields.find(x => x.key === fieldKey)
    if (f) return f
  }
  return undefined
}

function getFieldOptions(fieldKey: string): string[] {
  return getFieldMeta(fieldKey)?.options || []
}

function isListOp(op: string): boolean {
  return ['in_list', 'not_in_list'].includes(op)
}

/* ============ 类型定义 ============ */

interface Condition {
  id: string
  fieldKey: string
  op: string
  value: any
  valueMin?: number
  valueMax?: number
}

interface TagItem {
  id: string
  name: string
  type: 'manual' | 'model'
  category: string
  color: string
  memberCount: number
  rule: string                    // 规则描述（手工填或自动生成）
  conditions?: Condition[]         // 模型标签专属
  logics?: ('and' | 'or')[]        // 多条件间逻辑
  updateFreq?: string
  remark?: string
  createTime: string
}

interface GroupTag {
  name: string
  color?: string
}

interface LabelGroupItem {
  id: string
  groupName: string
  category: string
  description: string
  themeColor: string         // 组级配色：blue/green/orange/red/purple/pink/teal/gray
  tags: GroupTag[]
  tagCount: number
  memberCount: number        // 命中会员数
  createTime: string
}

/* ============ localStorage 持久化 ============ */

const LS_MANUAL_TAGS = 'lw_manual_tags'
const LS_MODEL_TAGS = 'lw_model_tags'
const LS_MANUAL_GROUPS = 'lw_manual_groups'
const LS_MODEL_GROUPS = 'lw_model_groups'
const LS_GROUP_GROUPS = 'lw_group_groups'

function loadLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (raw) return JSON.parse(raw) as T
  } catch { /* ignore */ }
  localStorage.setItem(key, JSON.stringify(fallback))
  return fallback
}

function saveLS<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value))
}

/** 迁移：将旧版 (tags: string[]) 升级为新版 (tags: GroupTag[]) */
function migrateLabelGroups(items: any[]): LabelGroupItem[] {
  return items.map((g: any): LabelGroupItem => {
    const themeColorMap: Record<string, string> = {
      '会员等级': 'purple', '会员状态': 'blue', '会员来源': 'green',
      '会员偏好': 'pink', '消费能力': 'orange',
      '价值分层': 'orange', '生命周期': 'blue', '会员属性': 'gray',
    }
    const theme = themeColorMap[g.category] || 'gray'
    // 兼容旧版：tags 可能是 string[] 或 GroupTag[]
    let tags: GroupTag[]
    if (Array.isArray(g.tags)) {
      tags = g.tags.map((t: any) =>
        typeof t === 'string' ? { name: t, color: undefined } : t
      )
    } else {
      tags = []
    }
    return {
      id: g.id || genId('G'),
      groupName: g.groupName || '',
      category: g.category || '',
      description: g.description || '',
      themeColor: g.themeColor || theme,
      tags,
      tagCount: tags.length,
      memberCount: typeof g.memberCount === 'number' ? g.memberCount : Math.floor(Math.random() * 500) + 20,
      createTime: g.createTime || genNow(),
    }
  })
}

function genId(prefix: string) {
  return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6)
}

function genNow() {
  return new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-')
}

function makeCondition(): Condition {
  return {
    id: genId('cond'),
    fieldKey: 'level',
    op: 'in_list',
    value: [],
  }
}

/* ============ 默认 Mock 标签数据 ============ */

const DEFAULT_MANUAL_TAGS: TagItem[] = [
  { id: 'MT01', name: '高价值', type: 'manual', category: '价值分层', color: 'orange', memberCount: 1286, rule: '消费总额5000+的会员', createTime: '2026-05-15 10:20:30' },
  { id: 'MT02', name: '活跃', type: 'manual', category: '会员状态', color: 'green', memberCount: 5620, rule: '近30天有消费记录', createTime: '2026-05-18 11:30:45' },
  { id: 'MT03', name: '新会员', type: 'manual', category: '会员状态', color: 'blue', memberCount: 523, rule: '注册30天内', createTime: '2026-05-22 09:15:20' },
  { id: 'MT04', name: '沉睡', type: 'manual', category: '会员状态', color: 'gray', memberCount: 3421, rule: '90天未消费', createTime: '2026-06-01 14:25:18' },
  { id: 'MT05', name: 'VIP', type: 'manual', category: '会员等级', color: 'purple', memberCount: 892, rule: '金卡及以上会员', createTime: '2026-06-10 13:55:12' },
  { id: 'MT06', name: '【813】活动参与', type: 'manual', category: '会员来源', color: 'pink', memberCount: 156, rule: '【813】洋湖水街中秋团圆季活动参与者', createTime: '2026-08-13 09:00:00' },
]

const DEFAULT_MODEL_TAGS: TagItem[] = [
  {
    id: 'MD01', name: '钻石级客户', type: 'model', category: '价值分层', color: 'red', memberCount: 412,
    rule: '黄金/钻石会员 AND 累计消费 ≥ 5000 AND 所属商业体=洋湖水街',
    updateFreq: 'daily',
    conditions: [
      { id: 'c1', fieldKey: 'level', op: 'in_list', value: ['黄金会员', '钻石会员'] },
      { id: 'c2', fieldKey: 'consume_total', op: 'gte', value: 5000 },
      { id: 'c3', fieldKey: 'business', op: 'eq', value: '洋湖水街' },
    ],
    logics: ['and', 'and'],
    createTime: '2026-05-20 15:30:00',
  },
  {
    id: 'MD02', name: '沉睡唤醒候选', type: 'model', category: '生命周期', color: 'gray', memberCount: 2145,
    rule: '近90天未消费 AND 积分余额 ≥ 500 AND 会员等级 ∈ {黄金, 白银}',
    updateFreq: 'daily',
    conditions: [
      { id: 'c1', fieldKey: 'last_consume', op: 'days_since', value: 90 },
      { id: 'c2', fieldKey: 'points_balance', op: 'gte', value: 500 },
      { id: 'c3', fieldKey: 'level', op: 'in_list', value: ['黄金会员', '白银会员'] },
    ],
    logics: ['and', 'and'],
    createTime: '2026-06-05 11:20:00',
  },
  {
    id: 'MD04', name: '高消费潜力', type: 'model', category: '消费行为', color: 'orange', memberCount: 689,
    rule: '累计消费 ≥ 3000 AND 消费频次 ≥ 3 AND 客单价 ≥ 200',
    updateFreq: 'daily',
    conditions: [
      { id: 'c1', fieldKey: 'consume_total', op: 'gte', value: 3000 },
      { id: 'c2', fieldKey: 'consume_freq_30', op: 'gte', value: 3 },
      { id: 'c3', fieldKey: 'avg_price', op: 'gte', value: 200 },
    ],
    logics: ['and', 'and'],
    createTime: '2026-07-01 14:00:00',
  },
  {
    id: 'MD05', name: '积分即将到期预警', type: 'model', category: '积分行为', color: 'red', memberCount: 923,
    rule: '积分即将到期=是 AND 积分余额 ≥ 500',
    updateFreq: 'daily',
    conditions: [
      { id: 'c1', fieldKey: 'points_expire_soon', op: 'is', value: true },
      { id: 'c2', fieldKey: 'points_balance', op: 'gte', value: 500 },
    ],
    logics: ['and'],
    createTime: '2026-07-10 16:30:00',
  },
]

const DEFAULT_MANUAL_GROUPS: LabelGroupItem[] = [
  { id: 'G1', groupName: '会员等级', category: '会员等级', description: '根据会员消费金额划分的等级体系', themeColor: 'purple', tags: [
    { name: '普通会员', color: 'gray' }, { name: '白银会员', color: 'blue' },
    { name: '黄金会员', color: 'orange' }, { name: '钻石会员', color: 'purple' },
    { name: '黑卡会员', color: 'red' },
  ], tagCount: 5, memberCount: 1860, createTime: '2026-05-15 10:20:30' },
  { id: 'G2', groupName: '会员状态', category: '会员状态', description: '基于会员近期活跃度的状态划分', themeColor: 'blue', tags: [
    { name: '活跃', color: 'green' }, { name: '沉睡', color: 'orange' },
    { name: '流失', color: 'red' }, { name: '潜在', color: 'blue' },
  ], tagCount: 4, memberCount: 2340, createTime: '2026-05-18 11:30:45' },
  { id: 'G3', groupName: '会员来源', category: '会员来源', description: '统计会员首次注册的渠道', themeColor: 'green', tags: [
    { name: '门店', color: 'blue' }, { name: '小程序', color: 'purple' },
    { name: '公众号', color: 'green' }, { name: '朋友推荐', color: 'pink' },
    { name: '活动引流', color: 'orange' },
  ], tagCount: 5, memberCount: 1520, createTime: '2026-05-22 09:15:20' },
  { id: 'G4', groupName: '会员偏好', category: '业态偏好', description: '会员主要消费业态偏好标签', themeColor: 'pink', tags: [
    { name: '服饰', color: 'pink' }, { name: '美妆', color: 'purple' },
    { name: '母婴', color: 'blue' }, { name: '食品', color: 'green' },
    { name: '家居', color: 'orange' }, { name: '电子', color: 'gray' },
  ], tagCount: 6, memberCount: 980, createTime: '2026-06-01 14:25:18' },
  { id: 'G5', groupName: '消费能力', category: '价值分层', description: '根据会员年度消费总额分层', themeColor: 'orange', tags: [
    { name: '高消费', color: 'red' }, { name: '中消费', color: 'orange' }, { name: '低消费', color: 'gray' },
  ], tagCount: 3, memberCount: 640, createTime: '2026-06-10 13:55:12' },
]

const DEFAULT_MODEL_GROUPS: LabelGroupItem[] = [
  { id: 'MG1', groupName: '价值分层', category: '价值分层', description: '基于RFM模型的会员价值自动分层', themeColor: 'orange', tags: [
    { name: '高价值', color: 'red' }, { name: '中价值', color: 'orange' },
    { name: '低价值', color: 'blue' }, { name: '无价值', color: 'gray' },
  ], tagCount: 4, memberCount: 2100, createTime: '2026-05-10 10:20:30' },
  { id: 'MG2', groupName: '活跃度模型', category: '生命周期', description: '基于登录/消费频次的活跃度自动计算', themeColor: 'blue', tags: [
    { name: '高活跃', color: 'green' }, { name: '中活跃', color: 'blue' }, { name: '低活跃', color: 'gray' },
  ], tagCount: 3, memberCount: 1750, createTime: '2026-05-12 11:30:45' },
  { id: 'MG3', groupName: 'RFM分层', category: '价值分层', description: 'Recency/Frequency/Monetary三维度综合评分', themeColor: 'purple', tags: [
    { name: 'R高F高M高', color: 'purple' }, { name: 'R低F低M低', color: 'gray' },
  ], tagCount: 2, memberCount: 890, createTime: '2026-06-20 13:55:12' },
]

const DEFAULT_GROUP_GROUPS: LabelGroupItem[] = [
  { id: 'GG1', groupName: '群类型', category: '会员来源', description: '企业微信会员群的业务类型划分', themeColor: 'green', tags: [
    { name: '福利群', color: 'pink' }, { name: '活动群', color: 'orange' },
    { name: 'VIP群', color: 'purple' }, { name: '售后群', color: 'blue' },
  ], tagCount: 4, memberCount: 48, createTime: '2026-05-20 10:20:30' },
  { id: 'GG2', groupName: '群活跃度', category: '会员状态', description: '基于群内消息量统计的活跃度标签', themeColor: 'blue', tags: [
    { name: '高活跃', color: 'green' }, { name: '中活跃', color: 'blue' }, { name: '低活跃', color: 'gray' },
  ], tagCount: 3, memberCount: 36, createTime: '2026-05-25 11:30:45' },
  { id: 'GG3', groupName: '群规模', category: '会员属性', description: '群成员数量规模划分', themeColor: 'gray', tags: [
    { name: '大群(200+)', color: 'red' }, { name: '中群(50-200)', color: 'orange' }, { name: '小群(<50)', color: 'green' },
  ], tagCount: 3, memberCount: 24, createTime: '2026-06-10 09:15:20' },
]

/* ============ 页面状态 ============ */

const activeTab = ref<'manual' | 'model' | 'group'>('manual')
const currentView = ref<'card' | 'group'>('card')
const filterKeyword = ref('')
const filterCategory = ref('')

const manualLabels = ref<TagItem[]>(loadLS(LS_MANUAL_TAGS, DEFAULT_MANUAL_TAGS))
const modelLabels = ref<TagItem[]>(loadLS(LS_MODEL_TAGS, DEFAULT_MODEL_TAGS))
// 加载旧数据并自动迁移为新版结构
function loadAndMigrate(key: string, fallback: LabelGroupItem[]): LabelGroupItem[] {
  const raw = loadLS<any[]>(key, fallback as any)
  // 如果是 fallback（首次），fallback 已经是新版了，直接返回
  if (raw === fallback) return fallback
  return migrateLabelGroups(raw)
}

const manualGroups = ref<LabelGroupItem[]>(loadAndMigrate(LS_MANUAL_GROUPS, DEFAULT_MANUAL_GROUPS))
const modelGroups = ref<LabelGroupItem[]>(loadAndMigrate(LS_MODEL_GROUPS, DEFAULT_MODEL_GROUPS))
const groupGroups = ref<LabelGroupItem[]>(loadAndMigrate(LS_GROUP_GROUPS, DEFAULT_GROUP_GROUPS))

const filteredLabels = computed<TagItem[]>(() => {
  let src = activeTab.value === 'manual' ? manualLabels.value : modelLabels.value
  if (filterKeyword.value) src = src.filter(t => t.name.includes(filterKeyword.value))
  if (filterCategory.value) src = src.filter(t => t.category === filterCategory.value)
  return src
})

const filteredLabelGroups = computed<LabelGroupItem[]>(() => {
  let src: LabelGroupItem[]
  if (activeTab.value === 'manual') src = manualGroups.value
  else if (activeTab.value === 'model') src = modelGroups.value
  else src = groupGroups.value
  if (filterKeyword.value) src = src.filter(g => g.groupName.includes(filterKeyword.value))
  if (filterCategory.value) src = src.filter(g => g.category === filterCategory.value)
  return src
})

const totalMemberCount = computed(() => {
  const set = new Set<number>()
  ;[...manualLabels.value, ...modelLabels.value].forEach(t => {
    // mock：用 hash 把标签分散到模拟会员 ID 集合
    const baseId = (t.id.charCodeAt(2) * 7 + t.memberCount) % 1000
    for (let i = 0; i < Math.min(t.memberCount, 100); i++) {
      set.add(baseId + i)
    }
  })
  return set.size.toLocaleString()
})

function updateFilteredLabels() { /* computed 自动响应 */ }
function updateFilteredLabelGroups() { /* computed 自动响应 */ }

/* ============ 标签表单 ============ */

const tagDialogVisible = ref(false)
const isEditTag = ref(false)
const editTagId = ref('')
const currentTag = ref<TagItem | null>(null)

const tagFormRef = ref()
const tagForm = reactive<Partial<TagItem> & { conditions: Condition[]; logics: ('and' | 'or')[] }>({
  id: '',
  name: '',
  type: 'manual',
  category: '',
  color: 'blue',
  memberCount: 0,
  rule: '',
  conditions: [],
  logics: [],
  updateFreq: 'daily',
  remark: '',
  createTime: '',
})

const tagFormRules: FormRules = {
  name: [{ required: true, message: '请输入标签名称', trigger: 'blur' }],
  type: [{ required: true, message: '请选择标签类型', trigger: 'change' }],
  category: [{ required: true, message: '请选择标签分类', trigger: 'change' }],
}

/* ============ 规则描述自动生成 ============ */

const AUTO_LABEL_MAP: Record<string, string> = Object.fromEntries(FIELD_GROUPS.flatMap(g =>
  g.fields.map(f => [f.key, f.label])
))

function buildSingleRule(cond: Condition): string {
  const fieldLabel = AUTO_LABEL_MAP[cond.fieldKey] || cond.fieldKey
  const opLabel = OP_LABEL_MAP[cond.op] || cond.op
  const meta = getFieldMeta(cond.fieldKey)
  if (!meta) return `${fieldLabel} ${opLabel} ?`

  switch (meta.valueType) {
    case 'enum': {
      if (Array.isArray(cond.value)) {
        const names = cond.value.map((v: any) => String(v)).join(', ')
        if (['in_list', 'eq'].includes(cond.op)) return `${fieldLabel} ∈ {${names}}`
        if (cond.op === 'not_in_list') return `${fieldLabel} ∉ {${names}}`
      }
      return `${fieldLabel} ${opLabel} ${cond.value ?? ''}`
    }
    case 'number':
      return `${fieldLabel} ${opLabel} ${cond.value ?? 0}`
    case 'number_range':
      return `${fieldLabel} ∈ [${cond.valueMin ?? 0}, ${cond.valueMax ?? 0}]`
    case 'date':
      if (cond.op === 'before') return `${fieldLabel} 早于 ${cond.value}`
      if (cond.op === 'after') return `${fieldLabel} 晚于 ${cond.value}`
      if (cond.op === 'between') return `${fieldLabel} 介于 ${(cond.value as any[])?.join(' 与 ') || ''}`
      return `${fieldLabel} ${opLabel} ${cond.value ?? ''}`
    case 'days':
      if (cond.op === 'days_within') return `${cond.value} 天内有${fieldLabel}`
      if (cond.op === 'days_since') return `近 ${cond.value} 天未发生${fieldLabel}`
      return `${fieldLabel} ${opLabel} ${cond.value}`
    case 'boolean':
      return `${fieldLabel} = ${cond.value ? '是' : '否'}`
    default:
      return `${fieldLabel} ${opLabel} ${cond.value ?? ''}`
  }
}

const autoRuleDesc = computed<string>(() => {
  if (tagForm.type !== 'model' || !tagForm.conditions.length) return ''
  const parts = tagForm.conditions.map(c => buildSingleRule(c))
  const logics = tagForm.logics as ('and' | 'or')[]
  let desc = parts[0]
  for (let i = 1; i < parts.length; i++) {
    const joiner = logics[i - 1] === 'or' ? ' OR ' : ' AND '
    desc += joiner + parts[i]
  }
  return desc
})

/* ============ 条件增删改 ============ */

function addCondition() {
  const newCond = makeCondition()
  const meta = getFieldMeta(newCond.fieldKey)
  // 初始化默认值
  if (meta?.valueType === 'enum') {
    newCond.value = isListOp(newCond.op) ? [] : (meta.options?.[0] || '')
  } else if (meta?.valueType === 'number') {
    newCond.value = 100
  } else if (meta?.valueType === 'boolean') {
    newCond.value = true
  } else if (meta?.valueType === 'days') {
    newCond.value = 30
  }
  tagForm.conditions.push(newCond)
  if (tagForm.conditions.length > 1) {
    tagForm.logics.push('and')
  }
}

function removeCondition(idx: number) {
  tagForm.conditions.splice(idx, 1)
  if (tagForm.logics.length >= tagForm.conditions.length) {
    tagForm.logics.splice(idx - 1 > 0 ? idx - 1 : 0, 1)
  }
}

function handleFieldChange(cond: Condition) {
  // 清掉不兼容的 op
  const availableOps = getOpOptions(cond.fieldKey)
  if (availableOps.length > 0 && !availableOps.some(o => o.value === cond.op)) {
    cond.op = availableOps[0].value
  }
  const meta = getFieldMeta(cond.fieldKey)
  if (meta?.valueType === 'enum') {
    cond.value = isListOp(cond.op) ? [] : (meta.options?.[0] || '')
  } else if (meta?.valueType === 'number') {
    cond.value = 100
  } else if (meta?.valueType === 'boolean') {
    cond.value = true
  } else if (meta?.valueType === 'days') {
    cond.value = 30
  }
}

function handleOpChange(cond: Condition) {
  const meta = getFieldMeta(cond.fieldKey)
  if (!meta) return
  // 枚举从单选切到多选 或 反过来
  if (meta.valueType === 'enum') {
    if (isListOp(cond.op) && !Array.isArray(cond.value)) {
      cond.value = cond.value ? [cond.value] : []
    } else if (!isListOp(cond.op) && Array.isArray(cond.value)) {
      cond.value = cond.value[0] || ''
    }
  }
}

/* ============ 新建/编辑 单标签 ============ */

function handleAddTag() {
  isEditTag.value = false
  editTagId.value = ''
  Object.assign(tagForm, {
    id: '',
    name: '',
    type: activeTab.value === 'model' ? 'model' : 'manual',
    category: '',
    color: 'blue',
    memberCount: 0,
    rule: '',
    conditions: [],
    logics: [],
    updateFreq: 'daily',
    remark: '',
    createTime: genNow(),
  })
  tagDialogVisible.value = true
}

function handleEditTag(tag: TagItem) {
  isEditTag.value = true
  editTagId.value = tag.id
  Object.assign(tagForm, JSON.parse(JSON.stringify(tag)))
  if (!tagForm.conditions) tagForm.conditions = []
  if (!tagForm.logics) tagForm.logics = []
  tagDialogVisible.value = true
}

function handleSaveTag() {
  tagFormRef.value?.validate(async (valid: boolean) => {
    if (!valid) return

    // 模型标签：自动用条件生成规则描述（用户也可手工覆盖）
    let finalRule = tagForm.rule || ''
    if (tagForm.type === 'model' && (!finalRule || finalRule.includes('暂无可生成'))) {
      finalRule = autoRuleDesc.value
    }

    const newTag: TagItem = {
      id: tagForm.id || genId('T'),
      name: tagForm.name!,
      type: tagForm.type as 'manual' | 'model',
      category: tagForm.category!,
      color: tagForm.color!,
      memberCount: tagForm.memberCount || Math.floor(Math.random() * 2000) + 100,
      rule: finalRule,
      conditions: tagForm.type === 'model' ? tagForm.conditions : undefined,
      logics: tagForm.type === 'model' ? tagForm.logics : undefined,
      updateFreq: tagForm.type === 'model' ? tagForm.updateFreq : undefined,
      remark: tagForm.remark,
      createTime: tagForm.createTime || genNow(),
    }

    const store = newTag.type === 'manual' ? manualLabels : modelLabels
    const LS_KEY = newTag.type === 'manual' ? LS_MANUAL_TAGS : LS_MODEL_TAGS

    if (isEditTag.value) {
      const idx = store.value.findIndex(t => t.id === editTagId.value)
      if (idx > -1) store.value[idx] = newTag
      ElMessage.success('修改成功')
    } else {
      store.value.unshift(newTag)
      ElMessage.success('新建成功')
    }

    saveLS(LS_KEY, store.value)
    tagDialogVisible.value = false
  })
}

function handleDeleteTag(tag: TagItem) {
  ElMessageBox.confirm(`确认删除标签【${tag.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      if (tag.type === 'manual') {
        manualLabels.value = manualLabels.value.filter(t => t.id !== tag.id)
        saveLS(LS_MANUAL_TAGS, manualLabels.value)
      } else {
        modelLabels.value = modelLabels.value.filter(t => t.id !== tag.id)
        saveLS(LS_MODEL_TAGS, modelLabels.value)
      }
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

/* ============ 查看会员 ============ */

const membersDialogVisible = ref(false)
const mockFilteredMembers = ref<any[]>([])

function handleViewMembers(tag: TagItem) {
  currentTag.value = tag
  // 简单 mock：从 api.ts 的 DEFAULT_MEMBERS 拿，按 tag 分散
  const base = [
    { id: 1, name: '张伟', phone: '188****7928', level: '黄金会员', points: 12580, consumeTotal: 8620, registerTime: '2025-12-15' },
    { id: 2, name: '李娜', phone: '139****5678', level: '白银会员', points: 6820, consumeTotal: 4200, registerTime: '2026-01-08' },
    { id: 3, name: '王芳', phone: '136****9012', level: '钻石会员', points: 35200, consumeTotal: 18500, registerTime: '2025-08-20' },
    { id: 4, name: '刘强', phone: '137****3456', level: '普通会员', points: 320, consumeTotal: 180, registerTime: '2026-07-01' },
    { id: 5, name: '陈静', phone: '135****7890', level: '黄金会员', points: 9860, consumeTotal: 5600, registerTime: '2026-02-14' },
    { id: 6, name: '赵磊', phone: '186****6789', level: '白银会员', points: 4150, consumeTotal: 2800, registerTime: '2026-04-22' },
    { id: 7, name: '孙丽', phone: '159****0123', level: '钻石会员', points: 28900, consumeTotal: 22000, registerTime: '2025-06-10' },
    { id: 8, name: '周军', phone: '189****4567', level: '普通会员', points: 80, consumeTotal: 50, registerTime: '2026-08-01' },
    { id: 9, name: '吴敏', phone: '133****8901', level: '黄金会员', points: 15600, consumeTotal: 12300, registerTime: '2025-11-05' },
    { id: 10, name: '郑涛', phone: '158****2345', level: '白银会员', points: 5430, consumeTotal: 3600, registerTime: '2026-03-18' },
  ]
  const seed = tag.id.charCodeAt(2) + tag.memberCount
  mockFilteredMembers.value = base.filter((_, i) => (seed + i) % 3 !== 0)
  membersDialogVisible.value = true
}

/* ============ 标签组弹窗 ============ */

// 获取"从已有标签添加"的下拉候选：始终展示手工标签 + 模型标签合并去重
// 会员群标签 Tab 本身没有单标签库，所以也从另外两个 Tab 取
const currentTabLabels = computed(() => {
  const merged: Array<{ name: string; color?: string; source: 'manual' | 'model' }> = []
  const seen = new Set<string>()
  manualLabels.value.forEach(t => {
    if (!seen.has(t.name)) { seen.add(t.name); merged.push({ name: t.name, color: t.color, source: 'manual' }) }
  })
  modelLabels.value.forEach(t => {
    if (!seen.has(t.name)) { seen.add(t.name); merged.push({ name: t.name, color: t.color, source: 'model' }) }
  })
  return merged
})

const groupDialogVisible = ref(false)
const isEditGroup = ref(false)
const groupFormRef = ref()
const groupForm = reactive<{
  id: string; groupName: string; category: string;
  description: string; themeColor: string;
  tags: GroupTag[];
}>({
  id: '', groupName: '', category: '',
  description: '', themeColor: 'blue', tags: [],
})

// 表单校验规则
const groupFormRules = {
  groupName: [{ required: true, message: '请填写标签组名称', trigger: 'blur' }],
  category: [{ required: true, message: '请选择标签分类', trigger: 'change' }],
  tagsMin: [{
    validator: (_: any, value: any, cb: any) => {
      if (!groupForm.tags || groupForm.tags.length === 0) cb(new Error('请至少添加一个标签'))
      else cb()
    },
    trigger: 'change',
  }],
}

// 弹窗内部临时变量
const groupInputVisible = ref(false)
const groupInputValue = ref('')
const groupInputRef = ref()
const groupBatchInput = ref('')
const groupAddFromExisting = ref('')

/** 把 tag 加进 groupForm.tags，自动去重 */
function addTagToGroup(name: string, color?: string): boolean {
  const trimmed = name.trim()
  if (!trimmed) return false
  if (groupForm.tags.some(t => t.name === trimmed)) return false
  groupForm.tags.push({ name: trimmed, color })
  return true
}

function handleAddGroup() {
  isEditGroup.value = false
  Object.assign(groupForm, {
    id: '', groupName: '', category: '',
    description: '', themeColor: 'blue', tags: [],
  })
  groupInputVisible.value = false
  groupInputValue.value = ''
  groupBatchInput.value = ''
  groupAddFromExisting.value = ''
  groupDialogVisible.value = true
}

function handleEditGroup(row: LabelGroupItem) {
  isEditGroup.value = true
  groupForm.id = row.id
  groupForm.groupName = row.groupName
  groupForm.category = row.category
  groupForm.description = row.description || ''
  groupForm.themeColor = row.themeColor || 'blue'
  groupForm.tags = row.tags.map(t => ({ ...t }))
  groupInputVisible.value = false
  groupInputValue.value = ''
  groupBatchInput.value = ''
  groupAddFromExisting.value = ''
  groupDialogVisible.value = true
}

// handleAddTagToGroup 就是打开编辑弹窗
const handleAddTagToGroup = handleEditGroup

/** 从已有标签下拉选一个加进来 */
function handleAddExistingTag(name: string) {
  if (!name) return
  const tag = currentTabLabels.value.find(t => t.name === name)
  addTagToGroup(name, tag?.color)
  groupAddFromExisting.value = ''
}

/** 批量添加：支持逗号、换行、分号分隔 */
function handleBatchAdd() {
  const input = groupBatchInput.value.trim()
  if (!input) return
  const parts = input.split(/[,，;；\n\r]/).map(s => s.trim()).filter(Boolean)
  let added = 0
  parts.forEach(p => { if (addTagToGroup(p)) added++ })
  if (added > 0) ElMessage.success(`成功添加 ${added} 个标签`)
  else ElMessage.info('标签已存在或为空，已跳过')
  groupBatchInput.value = ''
}

/** 手动输入框回车确认 */
function handleManualTagConfirm() {
  const val = groupInputValue.value.trim()
  if (val) addTagToGroup(val)
  groupInputVisible.value = false
  groupInputValue.value = ''
}

function handleSaveGroup() {
  // 1. el-form 校验
  groupFormRef.value?.validate(async (valid: boolean) => {
    if (!valid) return

    // 2. 重名校验（同 Tab 下同分类下不能重复）
    const store = activeTab.value === 'manual' ? manualGroups
      : activeTab.value === 'model' ? modelGroups
      : groupGroups
    const LS_KEY = activeTab.value === 'manual' ? LS_MANUAL_GROUPS
      : activeTab.value === 'model' ? LS_MODEL_GROUPS
      : LS_GROUP_GROUPS

    const duplicate = store.value.find(g =>
      g.groupName === groupForm.groupName.trim() && g.category === groupForm.category && g.id !== groupForm.id
    )
    if (duplicate) {
      ElMessage.warning(`已存在同名【${duplicate.groupName}】，请改名`)
      return
    }

    const newItem: LabelGroupItem = {
      id: groupForm.id || genId('G'),
      groupName: groupForm.groupName.trim(),
      category: groupForm.category,
      description: groupForm.description || '',
      themeColor: groupForm.themeColor || 'gray',
      tags: [...groupForm.tags],
      tagCount: groupForm.tags.length,
      memberCount: isEditGroup.value
        ? (store.value.find(g => g.id === groupForm.id)?.memberCount ?? Math.floor(Math.random() * 500) + 20)
        : Math.floor(Math.random() * 500) + 20,
      createTime: isEditGroup.value
        ? (store.value.find(g => g.id === groupForm.id)?.createTime || genNow())
        : genNow(),
    }

    if (isEditGroup.value) {
      const idx = store.value.findIndex(g => g.id === groupForm.id)
      if (idx > -1) store.value[idx] = newItem
      ElMessage.success('修改成功')
    } else {
      store.value.push(newItem)
      ElMessage.success('添加成功')
    }
    saveLS(LS_KEY, store.value)
    groupDialogVisible.value = false
  })
}

function handleDeleteGroup(row: LabelGroupItem) {
  ElMessageBox.confirm(`确认删除标签组【${row.groupName}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      const LS_KEY = activeTab.value === 'manual' ? LS_MANUAL_GROUPS
        : activeTab.value === 'model' ? LS_MODEL_GROUPS
        : LS_GROUP_GROUPS
      const store = activeTab.value === 'manual' ? manualGroups
        : activeTab.value === 'model' ? modelGroups
        : groupGroups
      store.value = store.value.filter(g => g.id !== row.id)
      saveLS(LS_KEY, store.value)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

/* ============ Tab 切换时默认视图 ============ */

watch(activeTab, (val) => {
  if (val === 'group') {
    currentView.value = 'group'
  } else {
    currentView.value = 'card'
  }
  filterKeyword.value = ''
  filterCategory.value = ''
})
</script>

<style scoped lang="scss">
.label-library {
  padding: 0;
}

/* 顶部工具栏 */
.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 20px;
  background: #fff;
  border-radius: 4px;
  margin-bottom: 12px;
}
.top-left {
  .tab-group {
    :deep(.el-radio-button__inner) {
      border-radius: 4px;
      padding: 8px 18px;
    }
  }
}
.top-right {
  display: flex;
  gap: 8px;
}

/* 统计卡片 */
.stat-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 16px;
}
.stat-card {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  text-align: center;
  border: 1px solid #f1f5f9;
  transition: transform .2s;
  &:hover { transform: translateY(-2px); }
  .stat-num {
    font-size: 32px;
    font-weight: 700;
    line-height: 1.2;
  }
  .stat-label {
    font-size: 13px;
    color: #64748b;
    margin-top: 6px;
  }
}
.stat-blue .stat-num { color: #6366f1; }
.stat-green .stat-num { color: #10b981; }
.stat-purple .stat-num { color: #8b5cf6; }
.stat-orange .stat-num { color: #f59e0b; }

/* 筛选条-卡片视图 */
.filter-bar-card {
  background: #fff;
  padding: 12px 16px;
  border-radius: 4px;
  margin-bottom: 12px;
  display: flex;
  gap: 12px;
  align-items: center;
}

/* 卡片网格 */
.card-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  min-height: 300px;
}
.tag-card {
  background: #fff;
  border-radius: 8px;
  padding: 18px 20px;
  border: 1px solid #f1f5f9;
  transition: all .25s;
  display: flex;
  flex-direction: column;
  &:hover {
    border-color: #6366f1;
    box-shadow: 0 6px 18px rgba(99,102,241,.1);
    transform: translateY(-2px);
  }
}
.tag-card-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}
.tag-card-info {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  color: #475569;
  .info-row {
    display: flex;
    gap: 4px;
  }
  .info-label {
    color: #94a3b8;
    flex-shrink: 0;
  }
  .member-count {
    color: #6366f1;
    font-weight: 600;
  }
}
.tag-card-rule {
  margin-top: 12px;
  padding: 10px 12px;
  background: linear-gradient(135deg, #f5f3ff, #f8fafc);
  border-radius: 6px;
  font-size: 13px;
  color: #334155;
  line-height: 1.6;
  flex: 1;
  min-height: 44px;
}
.tag-card-actions {
  margin-top: 12px;
  display: flex;
  justify-content: flex-end;
  gap: 4px;
  padding-top: 10px;
  border-top: 1px dashed #e2e8f0;
}
.empty-tip {
  grid-column: 1 / -1;
  text-align: center;
  padding: 60px 20px;
  color: #94a3b8;
  background: #fff;
  border-radius: 8px;
  border: 1px dashed #e2e8f0;
}

/* 表格视图 */
.table-wrap {
  background: #fff;
  padding: 16px;
  border-radius: 4px;
}
.filter-bar-table {
  display: flex;
  gap: 10px;
  margin-bottom: 12px;
}

/* 规则编辑器 */
.rules-editor {
  .rules-empty {
    padding: 30px;
    text-align: center;
    background: #f8fafc;
    border-radius: 6px;
    color: #94a3b8;
    font-size: 13px;
    border: 1px dashed #e2e8f0;
    margin-bottom: 12px;
  }
}
.condition-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 10px;
  padding: 10px 12px;
  background: #fafbff;
  border: 1px solid #eef0ff;
  border-radius: 6px;
}
.condition-logic {
  align-self: flex-start;
}
.condition-body {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}
.cond-value-wrap {
  display: flex;
  align-items: center;
  gap: 6px;
}
.range-sep {
  color: #94a3b8;
}
.days-suffix {
  color: #64748b;
  font-size: 13px;
}

/* 规则预览 */
.rule-preview {
  margin-top: 14px;
  padding: 12px 14px;
  background: linear-gradient(135deg, #fef3c7, #fef9c3);
  border: 1px solid #fde68a;
  border-radius: 6px;
}
.rule-preview-label {
  font-size: 12px;
  color: #92400e;
  margin-bottom: 6px;
}
.rule-preview-content {
  font-size: 14px;
  color: #78350f;
  font-weight: 500;
  font-family: 'SF Mono', Consolas, monospace;
  line-height: 1.6;
}

/* 标签输入 */
.tag-input-wrap {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  padding: 6px 8px;
  min-height: 36px;
  width: 100%;
}

/* 查看会员弹窗 */
.members-stats {
  margin-bottom: 12px;
  font-size: 14px;
  color: #475569;
}

/* ============ 标签组弹窗 · 主题色选择器 ============ */
.theme-color-picker {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.theme-dot {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
  &:hover { transform: scale(1.15); }
  &.active {
    box-shadow: 0 0 0 2px #fff, 0 0 0 4px #1E293B;
  }
  .el-icon {
    color: #fff;
    font-size: 12px;
  }
}

/* ============ 标签组弹窗 · 标签列表区 ============ */
.group-tags-wrapper {
  width: 100%;
}
.tags-input-row {
  display: flex;
  gap: 8px;
  align-items: center;
  margin-bottom: 12px;
}
.tags-display {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 6px;
  padding: 10px;
  border: 1px dashed #dcdfe6;
  border-radius: 8px;
  background: #fafbfc;
  min-height: 44px;
  margin-bottom: 4px;
}
.group-tag-item {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  .tag-color-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    margin-left: -4px;
    cursor: pointer;
    border: 1px solid #fff;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.08);
    transition: transform 0.15s;
    &:hover { transform: scale(1.3); }
  }
}
.tags-empty-hint {
  text-align: center;
  padding: 18px;
  color: #909399;
  font-size: 13px;
  border: 1px dashed #dcdfe6;
  border-radius: 8px;
  background: #fafbfc;
  margin-bottom: 4px;
}
.tags-count-hint {
  font-size: 12px;
  color: #909399;
  margin-top: 6px;
  b { color: #6366f1; }
}
</style>
