<template>
  <div class="material-center">
    <div class="page-header">
      <div class="header-title">
        <h2>素材中心</h2>
        <p class="desc">统一管理文本、图片、视频、网页、小程序等营销素材，支持分组管理、批量操作，导购端可直接调用</p>
      </div>
    </div>

    <div class="material-layout">
      <!-- 左侧分组管理 -->
      <aside class="group-sidebar">
        <div class="sidebar-header">
          <h3>分组管理</h3>
          <el-button type="primary" link size="small" @click="handleAddGroup">
            <el-icon><component :is="'Plus'" /></el-icon>新建
          </el-button>
        </div>
        <div class="sidebar-search">
          <el-input v-model="groupSearch" placeholder="搜索分组" clearable size="small" />
        </div>
        <div class="group-list">
          <div
            v-for="group in filteredGroups"
            :key="group.id"
            class="group-item"
            :class="{ active: currentGroup === group.id }"
            @click="currentGroup = group.id"
          >
            <div class="group-info">
              <span class="group-name">{{ group.name }}</span>
              <span class="group-count">{{ getGroupCount(group.id) }}</span>
            </div>
            <div class="group-actions" v-if="group.id !== 'all' && group.id !== 'ungrouped'">
              <el-icon size="14" @click.stop="handleEditGroup(group)"><component :is="'Edit'" /></el-icon>
              <el-icon size="14" @click.stop="handleDeleteGroup(group)"><component :is="'Delete'" /></el-icon>
            </div>
          </div>
        </div>
      </aside>

      <!-- 右侧素材管理 -->
      <main class="material-main">
        <el-tabs v-model="activeTab" type="border-card">
          <!-- 文本素材 -->
          <el-tab-pane label="文本素材" name="text">
            <template #label>
              <span>文本素材 <el-badge :value="textMaterials.length" class="tab-badge" /></span>
            </template>
            <div class="toolbar">
              <div class="filter-area">
                <el-input v-model="textFilter.name" placeholder="素材名称" clearable size="default" style="width: 180px" />
                <el-select v-model="textFilter.type" placeholder="分类" clearable size="default" style="width: 140px">
                  <el-option label="活动文案" value="活动文案" />
                  <el-option label="商品描述" value="商品描述" />
                  <el-option label="品牌介绍" value="品牌介绍" />
                  <el-option label="导购话术" value="导购话术" />
                </el-select>
                <el-button type="primary" @click="handleSearch">筛选</el-button>
                <el-button @click="handleReset">重置</el-button>
              </div>
              <div class="action-area">
                <el-button type="primary" @click="handleAddText">
                  <el-icon><component :is="'Plus'" /></el-icon>新建文本素材
                </el-button>
                <el-dropdown v-if="selectedTextIds.length" @command="(cmd: string) => handleBatchText(cmd)">
                  <el-button type="warning">
                    批量操作 ({{ selectedTextIds.length }})<el-icon class="el-icon--right"><component :is="'ArrowDown'" /></el-icon>
                  </el-button>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item command="move">移动到分组</el-dropdown-item>
                      <el-dropdown-item command="category">批量修改分类</el-dropdown-item>
                      <el-dropdown-item command="export">导出选中</el-dropdown-item>
                      <el-dropdown-item command="delete" divided>批量删除</el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
                <el-upload :auto-upload="false" :show-file-list="false" accept=".xlsx,.xls" @change="handleImportText">
                  <el-button>批量导入</el-button>
                </el-upload>
              </div>
            </div>
            <el-table :data="filteredTextMaterials" border stripe style="width: 100%" @selection-change="(sel: any[]) => selectedTextIds = sel.map((s: any) => s.id)">
              <el-table-column type="selection" width="45" />
              <el-table-column prop="name" label="素材名称" min-width="140" />
              <el-table-column prop="content" label="内容预览" min-width="300">
                <template #default="{ row }">{{ row.content.length > 60 ? row.content.slice(0, 60) + '...' : row.content }}</template>
              </el-table-column>
              <el-table-column prop="type" label="分类" width="100" align="center">
                <template #default="{ row }"><el-tag size="small">{{ row.type }}</el-tag></template>
              </el-table-column>
              <el-table-column prop="groupName" label="所属分组" width="120" align="center" />
              <el-table-column prop="usageCount" label="使用次数" width="90" align="center" sortable />
              <el-table-column prop="operator" label="操作人" width="100" align="center" />
              <el-table-column prop="createTime" label="操作时间" width="160" />
              <el-table-column label="操作" width="200" align="center" fixed="right">
                <template #default="{ row }">
                  <el-button type="primary" link size="small" @click="handleViewText(row)">查看</el-button>
                  <el-button type="warning" link size="small" @click="handleEditText(row)">编辑</el-button>
                  <el-button type="success" link size="small" @click="handleDuplicateText(row)">复制</el-button>
                  <el-button type="danger" link size="small" @click="handleDeleteText(row)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>
          </el-tab-pane>

          <!-- 图片素材 -->
          <el-tab-pane label="图片素材" name="image">
            <template #label>
              <span>图片素材 <el-badge :value="imageMaterials.length" class="tab-badge" /></span>
            </template>
            <div class="toolbar">
              <div class="filter-area">
                <el-input v-model="imageFilter.name" placeholder="素材名称" clearable size="default" style="width: 180px" />
                <el-select v-model="imageFilter.type" placeholder="分类" clearable size="default" style="width: 140px">
                  <el-option label="活动图片" value="活动图片" />
                  <el-option label="商品图片" value="商品图片" />
                  <el-option label="品牌图片" value="品牌图片" />
                </el-select>
                <el-button type="primary" @click="handleSearch">筛选</el-button>
                <el-button @click="handleReset">重置</el-button>
              </div>
              <div class="action-area">
                <el-button type="primary" @click="handleAddImage">
                  <el-icon><component :is="'Upload'" /></el-icon>上传图片
                </el-button>
                <el-dropdown v-if="selectedImageIds.length" @command="(cmd: string) => handleBatchImage(cmd)">
                  <el-button type="warning">
                    批量操作 ({{ selectedImageIds.length }})<el-icon class="el-icon--right"><component :is="'ArrowDown'" /></el-icon>
                  </el-button>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item command="move">移动到分组</el-dropdown-item>
                      <el-dropdown-item command="category">批量修改分类</el-dropdown-item>
                      <el-dropdown-item command="export">导出选中</el-dropdown-item>
                      <el-dropdown-item command="delete" divided>批量删除</el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
              </div>
            </div>
            <el-table :data="filteredImageMaterials" border stripe style="width: 100%" @selection-change="(sel: any[]) => selectedImageIds = sel.map((s: any) => s.id)">
              <el-table-column type="selection" width="45" />
              <el-table-column label="图片预览" width="120" align="center">
                <template #default="{ row }">
                  <el-image :src="row.url" style="width: 80px; height: 80px; object-fit: cover" fit="cover" preview-teleported />
                </template>
              </el-table-column>
              <el-table-column prop="name" label="素材名称" min-width="140" />
              <el-table-column prop="size" label="文件大小" width="100" />
              <el-table-column prop="type" label="分类" width="100" align="center">
                <template #default="{ row }"><el-tag size="small">{{ row.type }}</el-tag></template>
              </el-table-column>
              <el-table-column prop="groupName" label="所属分组" width="120" align="center" />
              <el-table-column prop="usageCount" label="使用次数" width="90" align="center" sortable />
              <el-table-column prop="operator" label="操作人" width="100" align="center" />
              <el-table-column prop="createTime" label="操作时间" width="160" />
              <el-table-column label="操作" width="200" align="center" fixed="right">
                <template #default="{ row }">
                  <el-button type="primary" link size="small" @click="handleViewImage(row)">查看</el-button>
                  <el-button type="warning" link size="small" @click="handleEditImage(row)">编辑</el-button>
                  <el-button type="success" link size="small" @click="handleDuplicateImage(row)">复制</el-button>
                  <el-button type="danger" link size="small" @click="handleDeleteImage(row)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>
          </el-tab-pane>

          <!-- 视频素材 -->
          <el-tab-pane label="视频素材" name="video">
            <template #label>
              <span>视频素材 <el-badge :value="videoMaterials.length" class="tab-badge" /></span>
            </template>
            <div class="toolbar">
              <div class="filter-area">
                <el-input v-model="videoFilter.name" placeholder="素材名称" clearable size="default" style="width: 180px" />
                <el-select v-model="videoFilter.type" placeholder="分类" clearable size="default" style="width: 140px">
                  <el-option label="活动视频" value="活动视频" />
                  <el-option label="品牌视频" value="品牌视频" />
                  <el-option label="商品视频" value="商品视频" />
                </el-select>
                <el-button type="primary" @click="handleSearch">筛选</el-button>
                <el-button @click="handleReset">重置</el-button>
              </div>
              <div class="action-area">
                <el-button type="primary" @click="handleAddVideo">
                  <el-icon><component :is="'Upload'" /></el-icon>上传视频
                </el-button>
                <el-dropdown v-if="selectedVideoIds.length" @command="(cmd: string) => handleBatchVideo(cmd)">
                  <el-button type="warning">
                    批量操作 ({{ selectedVideoIds.length }})<el-icon class="el-icon--right"><component :is="'ArrowDown'" /></el-icon>
                  </el-button>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item command="move">移动到分组</el-dropdown-item>
                      <el-dropdown-item command="category">批量修改分类</el-dropdown-item>
                      <el-dropdown-item command="export">导出选中</el-dropdown-item>
                      <el-dropdown-item command="delete" divided>批量删除</el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
              </div>
            </div>
            <el-table :data="filteredVideoMaterials" border stripe style="width: 100%" @selection-change="(sel: any[]) => selectedVideoIds = sel.map((s: any) => s.id)">
              <el-table-column type="selection" width="45" />
              <el-table-column label="封面" width="120" align="center">
                <template #default="{ row }">
                  <el-image :src="row.cover" style="width: 80px; height: 80px; object-fit: cover" fit="cover" />
                </template>
              </el-table-column>
              <el-table-column prop="name" label="视频标题" min-width="140" />
              <el-table-column prop="description" label="视频描述" min-width="200" show-overflow-tooltip />
              <el-table-column prop="duration" label="时长" width="90" align="center" />
              <el-table-column prop="size" label="文件大小" width="100" />
              <el-table-column prop="type" label="分类" width="100" align="center">
                <template #default="{ row }"><el-tag size="small">{{ row.type }}</el-tag></template>
              </el-table-column>
              <el-table-column prop="groupName" label="所属分组" width="120" align="center" />
              <el-table-column prop="usageCount" label="使用次数" width="90" align="center" sortable />
              <el-table-column prop="operator" label="操作人" width="100" align="center" />
              <el-table-column prop="createTime" label="操作时间" width="160" />
              <el-table-column label="操作" width="220" align="center" fixed="right">
                <template #default="{ row }">
                  <el-button type="primary" link size="small" @click="handleViewVideo(row)">查看</el-button>
                  <el-button type="warning" link size="small" @click="handleEditVideo(row)">编辑</el-button>
                  <el-button type="success" link size="small" @click="handleDownloadVideo(row)">下载</el-button>
                  <el-button type="danger" link size="small" @click="handleDeleteVideo(row)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>
          </el-tab-pane>

          <!-- 网页素材 -->
          <el-tab-pane label="网页素材" name="web">
            <template #label>
              <span>网页素材 <el-badge :value="webMaterials.length" class="tab-badge" /></span>
            </template>
            <div class="toolbar">
              <div class="filter-area">
                <el-input v-model="webFilter.name" placeholder="网页名称" clearable size="default" style="width: 180px" />
                <el-select v-model="webFilter.type" placeholder="网页类型" clearable size="default" style="width: 140px">
                  <el-option label="外链网页" value="外链网页" />
                  <el-option label="自定义网页" value="自定义网页" />
                </el-select>
                <el-button type="primary" @click="handleSearch">筛选</el-button>
                <el-button @click="handleReset">重置</el-button>
              </div>
              <div class="action-area">
                <el-button type="primary" @click="handleAddWeb">
                  <el-icon><component :is="'Plus'" /></el-icon>新建网页素材
                </el-button>
                <el-dropdown v-if="selectedWebIds.length" @command="(cmd: string) => handleBatchWeb(cmd)">
                  <el-button type="warning">
                    批量操作 ({{ selectedWebIds.length }})<el-icon class="el-icon--right"><component :is="'ArrowDown'" /></el-icon>
                  </el-button>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item command="move">移动到分组</el-dropdown-item>
                      <el-dropdown-item command="delete" divided>批量删除</el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
              </div>
            </div>
            <el-table :data="filteredWebMaterials" border stripe style="width: 100%" @selection-change="(sel: any[]) => selectedWebIds = sel.map((s: any) => s.id)">
              <el-table-column type="selection" width="45" />
              <el-table-column label="封面图" width="120" align="center">
                <template #default="{ row }">
                  <el-image v-if="row.cover" :src="row.cover" style="width: 80px; height: 50px" fit="cover" />
                  <span v-else>-</span>
                </template>
              </el-table-column>
              <el-table-column prop="name" label="网页标题" min-width="160" />
              <el-table-column prop="type" label="网页类型" width="120" align="center">
                <template #default="{ row }"><el-tag size="small" :type="row.type === '外链网页' ? 'primary' : 'success'">{{ row.type }}</el-tag></template>
              </el-table-column>
              <el-table-column prop="summary" label="摘要" min-width="200" show-overflow-tooltip />
              <el-table-column prop="link" label="外链/正文" min-width="200" show-overflow-tooltip>
                <template #default="{ row }">{{ row.type === '外链网页' ? row.link : row.content ? '自定义正文' : '-' }}</template>
              </el-table-column>
              <el-table-column prop="groupName" label="所属分组" width="120" align="center" />
              <el-table-column prop="operator" label="操作人" width="100" align="center" />
              <el-table-column prop="createTime" label="操作时间" width="160" />
              <el-table-column label="操作" width="180" align="center" fixed="right">
                <template #default="{ row }">
                  <el-button type="primary" link size="small" @click="handleViewWeb(row)">查看</el-button>
                  <el-button type="warning" link size="small" @click="handleEditWeb(row)">编辑</el-button>
                  <el-button type="danger" link size="small" @click="handleDeleteWeb(row)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>
          </el-tab-pane>

          <!-- 小程序素材 -->
          <el-tab-pane label="小程序素材" name="miniapp">
            <template #label>
              <span>小程序素材 <el-badge :value="miniappMaterials.length" class="tab-badge" /></span>
            </template>
            <div class="toolbar">
              <div class="filter-area">
                <el-input v-model="miniappFilter.name" placeholder="小程序名称" clearable size="default" style="width: 180px" />
                <el-button type="primary" @click="handleSearch">筛选</el-button>
                <el-button @click="handleReset">重置</el-button>
              </div>
              <div class="action-area">
                <el-button type="primary" @click="handleAddMiniapp">
                  <el-icon><component :is="'Plus'" /></el-icon>新建小程序素材
                </el-button>
                <el-dropdown v-if="selectedMiniappIds.length" @command="(cmd: string) => handleBatchMiniapp(cmd)">
                  <el-button type="warning">
                    批量操作 ({{ selectedMiniappIds.length }})<el-icon class="el-icon--right"><component :is="'ArrowDown'" /></el-icon>
                  </el-button>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item command="move">移动到分组</el-dropdown-item>
                      <el-dropdown-item command="delete" divided>批量删除</el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
              </div>
            </div>
            <el-table :data="filteredMiniappMaterials" border stripe style="width: 100%" @selection-change="(sel: any[]) => selectedMiniappIds = sel.map((s: any) => s.id)">
              <el-table-column type="selection" width="45" />
              <el-table-column label="小程序封面" width="120" align="center">
                <template #default="{ row }">
                  <el-image v-if="row.cover" :src="row.cover" style="width: 60px; height: 50px" fit="cover" />
                  <span v-else>-</span>
                </template>
              </el-table-column>
              <el-table-column prop="name" label="小程序标题" min-width="160" />
              <el-table-column prop="appid" label="小程序appid" width="180" />
              <el-table-column prop="path" label="小程序路径" min-width="180" show-overflow-tooltip />
              <el-table-column prop="groupName" label="所属分组" width="120" align="center" />
              <el-table-column prop="operator" label="操作人" width="100" align="center" />
              <el-table-column prop="createTime" label="操作时间" width="160" />
              <el-table-column label="操作" width="180" align="center" fixed="right">
                <template #default="{ row }">
                  <el-button type="primary" link size="small" @click="handleViewMiniapp(row)">查看</el-button>
                  <el-button type="warning" link size="small" @click="handleEditMiniapp(row)">编辑</el-button>
                  <el-button type="danger" link size="small" @click="handleDeleteMiniapp(row)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>
          </el-tab-pane>

          <!-- 导购端使用说明 -->
          <el-tab-pane label="导购端使用" name="guide">
            <div class="guide-content">
              <el-row :gutter="20">
                <el-col :span="12">
                  <el-card shadow="hover">
                    <template #header>
                      <div class="card-header">
                        <span>📱 导购端调用方式</span>
                      </div>
                    </template>
                    <div class="guide-step">
                      <div class="step-item">
                        <div class="step-num">1</div>
                        <div class="step-desc">
                          <h4>进入素材中心</h4>
                          <p>导购登录企业微信/导购端小程序，在工作台点击"素材中心"入口</p>
                        </div>
                      </div>
                      <div class="step-item">
                        <div class="step-num">2</div>
                        <div class="step-desc">
                          <h4>按类型选择素材</h4>
                          <p>支持按文本、图片、视频分类浏览，也可按分组快速定位所需素材</p>
                        </div>
                      </div>
                      <div class="step-item">
                        <div class="step-num">3</div>
                        <div class="step-desc">
                          <h4>一键分享发送</h4>
                          <p>选中素材后可直接发送给会员，支持微信好友、朋友圈、会员群等多种渠道</p>
                        </div>
                      </div>
                      <div class="step-item">
                        <div class="step-num">4</div>
                        <div class="step-desc">
                          <h4>查看使用统计</h4>
                          <p>素材被使用后会自动统计使用次数，管理员可在后台查看素材效果</p>
                        </div>
                      </div>
                    </div>
                  </el-card>
                </el-col>
                <el-col :span="12">
                  <el-card shadow="hover">
                    <template #header>
                      <div class="card-header">
                        <span>📊 使用场景说明</span>
                      </div>
                    </template>
                    <el-steps direction="vertical" :active="0" class="guide-steps">
                      <el-step title="活动邀约" description="导购在门店活动期间，通过素材中心快速发送活动海报和文案给会员" />
                      <el-step title="商品推荐" description="根据会员需求，推荐商品图片、视频等素材，提升转化率" />
                      <el-step title="售后服务" description="处理客诉时，快速发送售后政策文本说明，降低沟通成本" />
                      <el-step title="日常问候" description="节日、生日时发送品牌关怀文案，增强会员粘性" />
                    </el-steps>
                  </el-card>
                </el-col>
              </el-row>

              <el-card shadow="hover" style="margin-top: 20px">
                <template #header>
                  <div class="card-header">
                    <span>👩‍💼 导购端操作演示</span>
                  </div>
                </template>
                <el-row :gutter="30" class="demo-row">
                  <el-col :span="8" v-for="(demo, idx) in guideDemos" :key="idx">
                    <div class="demo-item">
                      <el-image :src="demo.image" class="demo-image" fit="contain" />
                      <div class="demo-title">{{ demo.title }}</div>
                      <div class="demo-desc">{{ demo.desc }}</div>
                    </div>
                  </el-col>
                </el-row>
              </el-card>

              <el-alert type="info" show-icon :closable="false" style="margin-top: 20px">
                <template #title>
                  <span>💡 提示：管理员在本页面维护的素材，导购端会实时同步；支持导购端上传临时素材（个人分组），但不计入正式素材库。</span>
                </template>
              </el-alert>
            </div>
          </el-tab-pane>
        </el-tabs>
      </main>
    </div>

    <!-- 新建分组对话框 -->
    <el-dialog v-model="groupDialogVisible" :title="editingGroup ? '编辑分组' : '新建分组'" width="400px">
      <el-form :model="groupForm" label-width="80px">
        <el-form-item label="分组名称">
          <el-input v-model="groupForm.name" placeholder="请输入分组名称" maxlength="20" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="groupForm.desc" type="textarea" :rows="2" placeholder="分组描述（选填）" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="groupDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitGroup">确定</el-button>
      </template>
    </el-dialog>

    <!-- 移动分组对话框 -->
    <el-dialog v-model="moveDialogVisible" title="移动到分组" width="400px">
      <el-form :model="moveForm" label-width="80px">
        <el-form-item label="选择分组">
          <el-tree
            :data="groupTreeData"
            :props="{ label: 'name', children: 'children' }"
            node-key="id"
            default-expand-all
            highlight-current
            @node-click="(node: any) => moveForm.groupId = node.id"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="moveDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitMove">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// ================= 分组管理 =================
interface GroupItem { id: string; name: string; desc: string; isSystem?: boolean }

const groups = ref<GroupItem[]>([
  { id: 'all', name: '全部素材', desc: '查看所有素材', isSystem: true },
  { id: 'ungrouped', name: '未分组', desc: '未分配分组的素材', isSystem: true },
  { id: 'g1', name: '节日活动', desc: '春节、中秋、国庆等节日活动素材' },
  { id: 'g2', name: '商品推广', desc: '商品详情图、卖点文案等' },
  { id: 'g3', name: '品牌形象', desc: '品牌LOGO、宣传片等' },
  { id: 'g4', name: '售后服务', desc: '售后政策、退换货流程说明' },
  { id: 'g5', name: '导购培训', desc: '导购话术、培训素材' },
])

const groupSearch = ref('')
const currentGroup = ref('all')

const filteredGroups = computed(() => {
  if (!groupSearch.value) return groups.value
  return groups.value.filter(g => g.name.includes(groupSearch.value))
})

const groupTreeData = computed(() => {
  const normalGroups = groups.value.filter(g => g.id !== 'all' && g.id !== 'ungrouped')
  return normalGroups.map(g => ({ id: g.id, name: g.name }))
})

function getGroupCount(groupId: string): number {
  if (groupId === 'all') return textMaterials.value.length + imageMaterials.value.length + videoMaterials.value.length
  if (groupId === 'ungrouped') {
    const countText = textMaterials.value.filter(m => !m.groupId || m.groupId === 'ungrouped').length
    const countImage = imageMaterials.value.filter(m => !m.groupId || m.groupId === 'ungrouped').length
    const countVideo = videoMaterials.value.filter(m => !m.groupId || m.groupId === 'ungrouped').length
    return countText + countImage + countVideo
  }
  const countText = textMaterials.value.filter(m => m.groupId === groupId).length
  const countImage = imageMaterials.value.filter(m => m.groupId === groupId).length
  const countVideo = videoMaterials.value.filter(m => m.groupId === groupId).length
  return countText + countImage + countVideo
}

// 分组操作
const groupDialogVisible = ref(false)
const editingGroup = ref<GroupItem | null>(null)
const groupForm = reactive({ name: '', desc: '' })

function handleAddGroup() {
  editingGroup.value = null
  Object.assign(groupForm, { name: '', desc: '' })
  groupDialogVisible.value = true
}

function handleEditGroup(group: GroupItem) {
  editingGroup.value = group
  Object.assign(groupForm, { name: group.name, desc: group.desc })
  groupDialogVisible.value = true
}

function handleDeleteGroup(group: GroupItem) {
  ElMessageBox.confirm(`确认删除分组【${group.name}】吗？分组下的素材将变为未分组状态。`, '删除确认', { type: 'warning' })
    .then(() => {
      groups.value = groups.value.filter(g => g.id !== group.id)
      ElMessage.success('删除成功')
    }).catch(() => {})
}

function handleSubmitGroup() {
  if (!groupForm.name) { ElMessage.warning('请输入分组名称'); return }
  if (editingGroup.value) {
    editingGroup.value.name = groupForm.name
    editingGroup.value.desc = groupForm.desc
    ElMessage.success('修改成功')
  } else {
    const newGroup: GroupItem = {
      id: 'g' + Date.now(),
      name: groupForm.name,
      desc: groupForm.desc
    }
    groups.value.push(newGroup)
    ElMessage.success('创建成功')
  }
  groupDialogVisible.value = false
}

// ================= Tab 切换 =================
const activeTab = ref('text')

// ================= 文本素材 =================
interface MaterialTextItem {
  id: string; name: string; content: string; type: string;
  groupId: string; groupName: string; usageCount: number; operator: string; createTime: string
}

const textMaterials = ref<MaterialTextItem[]>([
  { id: 't1', name: '新年祝福文案', content: '亲爱的会员朋友，新年伊始，万象更新！洋湖水街祝您新年快乐，阖家幸福！', type: '活动文案', groupId: 'g1', groupName: '节日活动', usageCount: 156, operator: '管理员', createTime: '2026-01-01 09:00:00' },
  { id: 't2', name: '中秋活动邀约', content: '月圆人团圆，中秋佳节泓盈为您准备了丰盛礼盒，满199减50，快来选购吧！', type: '活动文案', groupId: 'g1', groupName: '节日活动', usageCount: 89, operator: '管理员', createTime: '2026-08-01 10:30:00' },
  { id: 't3', name: '夏季新品推荐', content: '2026夏季新品，轻薄透气，时尚百搭，全场新品8折优惠！', type: '商品描述', groupId: 'g2', groupName: '商品推广', usageCount: 234, operator: '管理员', createTime: '2026-06-15 14:20:00' },
  { id: 't4', name: '导购迎宾话术', content: '您好，欢迎光临！今天我们店里有特别活动，我可以为您介绍一下吗？', type: '导购话术', groupId: 'g5', groupName: '导购培训', usageCount: 567, operator: '管理员', createTime: '2026-05-10 08:45:00' },
  { id: 't5', name: '品牌介绍', content: '洋湖水街，专注品质生活20年，为您提供优质商品和贴心服务。', type: '品牌介绍', groupId: 'g3', groupName: '品牌形象', usageCount: 123, operator: '管理员', createTime: '2026-03-20 16:00:00' },
  { id: 't6', name: '售后政策说明', content: '我们提供7天无理由退换货服务，商品需保持完好状态，凭小票即可办理。', type: '品牌介绍', groupId: 'g4', groupName: '售后服务', usageCount: 89, operator: '管理员', createTime: '2026-04-15 11:30:00' },
  { id: 't7', name: '会员专享话术', content: '作为我们的会员，您今天可以享受95折优惠，还能获得双倍积分哦！', type: '导购话术', groupId: 'g5', groupName: '导购培训', usageCount: 345, operator: '管理员', createTime: '2026-07-01 09:15:00' },
  { id: 't8', name: '未分类文案示例', content: '这是一段还未归类的文本素材示例。', type: '活动文案', groupId: 'ungrouped', groupName: '未分组', usageCount: 0, operator: '管理员', createTime: '2026-08-15 10:00:00' },
])

const textFilter = reactive({ name: '', type: '' })
const selectedTextIds = ref<string[]>([])

const filteredTextMaterials = computed(() => {
  let list = textMaterials.value
  if (currentGroup.value !== 'all') {
    list = list.filter(m => m.groupId === currentGroup.value)
  }
  if (textFilter.name) list = list.filter(m => m.name.includes(textFilter.name))
  if (textFilter.type) list = list.filter(m => m.type === textFilter.type)
  return list
})

// 文本素材操作
function handleAddText() {
  ElMessageBox.prompt('请输入素材名称', '新建文本素材', {
    inputPattern: /.+/,
    inputErrorMessage: '素材名称不能为空'
  }).then(({ value }) => {
    ElMessageBox.prompt('请输入文本内容', '新建文本素材 - 内容', {
      inputType: 'textarea',
      inputPattern: /.+/,
      inputErrorMessage: '内容不能为空',
      customClass: 'textarea-dialog'
    }).then(({ value: content }) => {
      textMaterials.value.unshift({
        id: 't' + Date.now(),
        name: value,
        content,
        type: '活动文案',
        groupId: currentGroup.value !== 'all' ? currentGroup.value : 'ungrouped',
        groupName: groups.value.find(g => g.id === (currentGroup.value !== 'all' ? currentGroup.value : 'ungrouped'))?.name || '未分组',
        usageCount: 0,
        createTime: new Date().toLocaleString('zh-CN')
      })
      ElMessage.success('创建成功')
    }).catch(() => {})
  }).catch(() => {})
}

function handlePreviewText(row: MaterialTextItem) {
  ElMessageBox.alert(row.content, row.name, { confirmButtonText: '关闭' })
}

function handleEditText(row: MaterialTextItem) {
  ElMessageBox.prompt('修改内容', '编辑：' + row.name, {
    inputValue: row.content,
    inputType: 'textarea',
    customClass: 'textarea-dialog'
  }).then(({ value }) => {
    row.content = value
    ElMessage.success('修改成功')
  }).catch(() => {})
}

function handleDuplicateText(row: MaterialTextItem) {
  textMaterials.value.unshift({
    ...row,
    id: 't' + Date.now(),
    name: row.name + ' (副本)',
    usageCount: 0,
    createTime: new Date().toLocaleString('zh-CN')
  })
  ElMessage.success('复制成功')
}

function handleDeleteText(row: MaterialTextItem) {
  ElMessageBox.confirm(`确认删除【${row.name}】吗？`, '提示', { type: 'warning' })
    .then(() => {
      textMaterials.value = textMaterials.value.filter(m => m.id !== row.id)
      ElMessage.success('删除成功')
    }).catch(() => {})
}

function handleBatchText(cmd: string) {
  if (!selectedTextIds.value.length) { ElMessage.warning('请先选择素材'); return }
  if (cmd === 'delete') {
    ElMessageBox.confirm(`确认删除选中的 ${selectedTextIds.value.length} 条素材吗？`, '批量删除', { type: 'warning' })
      .then(() => {
        textMaterials.value = textMaterials.value.filter(m => !selectedTextIds.value.includes(m.id))
        selectedTextIds.value = []
        ElMessage.success('批量删除成功')
      }).catch(() => {})
  } else if (cmd === 'move') {
    moveDialogVisible.value = true
    moveForm.type = 'text'
  } else if (cmd === 'category') {
    ElMessageBox.prompt('请输入新分类名称', '批量修改分类').then(({ value }) => {
      textMaterials.value.forEach(m => {
        if (selectedTextIds.value.includes(m.id)) m.type = value
      })
      ElMessage.success('批量修改成功')
    }).catch(() => {})
  } else if (cmd === 'export') {
    ElMessage.info(`已导出 ${selectedTextIds.value.length} 条文本素材`)
  }
}

function handleImportText() {
  ElMessage.success('批量导入成功')
}

// ================= 图片素材 =================
interface MaterialImageItem {
  id: string; name: string; url: string; size: string; type: string;
  groupId: string; groupName: string; usageCount: number; operator: string; createTime: string
}

const imageMaterials = ref<MaterialImageItem[]>([
  { id: 'i1', name: '春节促销海报', url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=spring%20festival%20promotion%20poster%20red%20gold&image_size=square', size: '2.5MB', type: '活动图片', groupId: 'g1', groupName: '节日活动', usageCount: 234, operator: '管理员', createTime: '2026-01-15 10:00:00' },
  { id: 'i2', name: '中秋礼盒图', url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mid%20autumn%20mooncake%20gift%20box&image_size=square', size: '3.1MB', type: '活动图片', groupId: 'g1', groupName: '节日活动', usageCount: 178, operator: '管理员', createTime: '2026-08-10 09:30:00' },
  { id: 'i3', name: '夏季新品主图', url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=summer%20fashion%20new%20arrivals%20main%20image&image_size=square', size: '1.8MB', type: '商品图片', groupId: 'g2', groupName: '商品推广', usageCount: 456, operator: '管理员', createTime: '2026-06-20 14:20:00' },
  { id: 'i4', name: '品牌LOGO', url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=brand%20logo%20minimal%20elegant&image_size=square', size: '0.5MB', type: '品牌图片', groupId: 'g3', groupName: '品牌形象', usageCount: 890, operator: '管理员', createTime: '2026-01-01 00:00:00' },
  { id: 'i5', name: '导购培训资料', url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=training%20materials%20professional&image_size=square', size: '1.2MB', type: '商品图片', groupId: 'g5', groupName: '导购培训', usageCount: 45, operator: '管理员', createTime: '2026-05-15 16:45:00' },
])

const imageFilter = reactive({ name: '', type: '' })
const selectedImageIds = ref<string[]>([])

const filteredImageMaterials = computed(() => {
  let list = imageMaterials.value
  if (currentGroup.value !== 'all') {
    list = list.filter(m => m.groupId === currentGroup.value)
  }
  if (imageFilter.name) list = list.filter(m => m.name.includes(imageFilter.name))
  if (imageFilter.type) list = list.filter(m => m.type === imageFilter.type)
  return list
})

function handleAddImage() {
  ElMessageBox.prompt('请输入图片素材名称', '上传图片素材').then(({ value }) => {
    imageMaterials.value.unshift({
      id: 'i' + Date.now(),
      name: value,
      url: `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(value)}&image_size=square`,
      size: (Math.random() * 3 + 0.5).toFixed(1) + 'MB',
      type: '商品图片',
      groupId: currentGroup.value !== 'all' ? currentGroup.value : 'ungrouped',
      groupName: groups.value.find(g => g.id === (currentGroup.value !== 'all' ? currentGroup.value : 'ungrouped'))?.name || '未分组',
      usageCount: 0,
      createTime: new Date().toLocaleString('zh-CN')
    })
    ElMessage.success('上传成功')
  }).catch(() => {})
}

function handlePreviewImage(row: MaterialImageItem) {
  ElMessageBox.alert(`<img src="${row.url}" style="max-width: 100%" />`, row.name, { dangerouslyUseHTMLString: true, confirmButtonText: '关闭' })
}

function handleEditImage(row: MaterialImageItem) {
  ElMessageBox.prompt('修改素材名称', '编辑：' + row.name, { inputValue: row.name }).then(({ value }) => {
    row.name = value
    ElMessage.success('修改成功')
  }).catch(() => {})
}

function handleDuplicateImage(row: MaterialImageItem) {
  imageMaterials.value.unshift({
    ...row,
    id: 'i' + Date.now(),
    name: row.name + ' (副本)',
    usageCount: 0,
    createTime: new Date().toLocaleString('zh-CN')
  })
  ElMessage.success('复制成功')
}

function handleDeleteImage(row: MaterialImageItem) {
  ElMessageBox.confirm(`确认删除【${row.name}】吗？`, '提示', { type: 'warning' })
    .then(() => {
      imageMaterials.value = imageMaterials.value.filter(m => m.id !== row.id)
      ElMessage.success('删除成功')
    }).catch(() => {})
}

function handleBatchImage(cmd: string) {
  if (!selectedImageIds.value.length) { ElMessage.warning('请先选择素材'); return }
  if (cmd === 'delete') {
    ElMessageBox.confirm(`确认删除选中的 ${selectedImageIds.value.length} 条素材吗？`, '批量删除', { type: 'warning' })
      .then(() => {
        imageMaterials.value = imageMaterials.value.filter(m => !selectedImageIds.value.includes(m.id))
        selectedImageIds.value = []
        ElMessage.success('批量删除成功')
      }).catch(() => {})
  } else if (cmd === 'move') {
    moveDialogVisible.value = true
    moveForm.type = 'image'
  } else if (cmd === 'category') {
    ElMessageBox.prompt('请输入新分类名称', '批量修改分类').then(({ value }) => {
      imageMaterials.value.forEach(m => {
        if (selectedImageIds.value.includes(m.id)) m.type = value
      })
      ElMessage.success('批量修改成功')
    }).catch(() => {})
  } else if (cmd === 'export') {
    ElMessage.info(`已导出 ${selectedImageIds.value.length} 条图片素材`)
  }
}

// ================= 视频素材 =================
interface MaterialVideoItem {
  id: string; name: string; description: string; cover: string; duration: string; size: string; type: string;
  groupId: string; groupName: string; usageCount: number; operator: string; createTime: string
}

const videoMaterials = ref<MaterialVideoItem[]>([
  { id: 'v1', name: '春节宣传片', description: '精彩视频内容', cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=spring%20festival%20promotion%20video%20cover&image_size=square', duration: '00:45', size: '25MB', type: '活动视频', groupId: 'g1', groupName: '节日活动', usageCount: 67, operator: '管理员', createTime: '2026-01-20 11:00:00' },
  { id: 'v2', name: '品牌形象片', description: '精彩视频内容', cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=brand%20image%20video%20cover&image_size=square', duration: '01:30', size: '45MB', type: '品牌视频', groupId: 'g3', groupName: '品牌形象', usageCount: 23, operator: '管理员', createTime: '2026-02-01 09:00:00' },
  { id: 'v3', name: '商品使用演示', description: '精彩视频内容', cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=product%20demo%20video%20cover&image_size=square', duration: '02:00', size: '55MB', type: '商品视频', groupId: 'g2', groupName: '商品推广', usageCount: 128, operator: '管理员', createTime: '2026-07-10 15:30:00' },
])

const videoFilter = reactive({ name: '', type: '' })
const selectedVideoIds = ref<string[]>([])

const filteredVideoMaterials = computed(() => {
  let list = videoMaterials.value
  if (currentGroup.value !== 'all') {
    list = list.filter(m => m.groupId === currentGroup.value)
  }
  if (videoFilter.name) list = list.filter(m => m.name.includes(m.name))
  if (videoFilter.type) list = list.filter(m => m.type === videoFilter.type)
  return list
})

function handleAddVideo() {
  ElMessageBox.prompt('请输入视频素材名称', '上传视频素材').then(({ value }) => {
    videoMaterials.value.unshift({
      id: 'v' + Date.now(),
      name: value,
      cover: `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(value)}&image_size=square`,
      duration: '00:30',
      size: '30MB',
      type: '商品视频',
      groupId: currentGroup.value !== 'all' ? currentGroup.value : 'ungrouped',
      groupName: groups.value.find(g => g.id === (currentGroup.value !== 'all' ? currentGroup.value : 'ungrouped'))?.name || '未分组',
      usageCount: 0,
      createTime: new Date().toLocaleString('zh-CN')
    })
    ElMessage.success('上传成功')
  }).catch(() => {})
}

function handlePreviewVideo(row: MaterialVideoItem) {
  ElMessage.info(`预览视频：${row.name}（时长 ${row.duration}）`)
}

function handleEditVideo(row: MaterialVideoItem) {
  ElMessageBox.prompt('修改素材名称', '编辑：' + row.name, { inputValue: row.name }).then(({ value }) => {
    row.name = value
    ElMessage.success('修改成功')
  }).catch(() => {})
}

function handleDeleteVideo(row: MaterialVideoItem) {
  ElMessageBox.confirm(`确认删除【${row.name}】吗？`, '提示', { type: 'warning' })
    .then(() => {
      videoMaterials.value = videoMaterials.value.filter(m => m.id !== row.id)
      ElMessage.success('删除成功')
    }).catch(() => {})
}

function handleBatchVideo(cmd: string) {
  if (!selectedVideoIds.value.length) { ElMessage.warning('请先选择素材'); return }
  if (cmd === 'delete') {
    ElMessageBox.confirm(`确认删除选中的 ${selectedVideoIds.value.length} 条素材吗？`, '批量删除', { type: 'warning' })
      .then(() => {
        videoMaterials.value = videoMaterials.value.filter(m => !selectedVideoIds.value.includes(m.id))
        selectedVideoIds.value = []
        ElMessage.success('批量删除成功')
      }).catch(() => {})
  } else if (cmd === 'move') {
    moveDialogVisible.value = true
    moveForm.type = 'video'
  } else if (cmd === 'export') {
    ElMessage.info(`已导出 ${selectedVideoIds.value.length} 条视频素材`)
  }
}

// ================= 网页素材 =================
interface MaterialWebItem {
  id: string; name: string; type: string; cover: string; summary: string; link: string; content: string;
  groupId: string; groupName: string; operator: string; createTime: string
}

const webMaterials = ref<MaterialWebItem[]>([
  { id: 'w1', name: '春季促销活动页', type: '外链网页', cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=spring%20sale%20web%20cover&image_size=square', summary: '春季大促，全场低至5折', link: 'https://example.com/spring-sale', content: '', groupId: 'g1', groupName: '节日活动', operator: '管理员', createTime: '2026-03-01 10:00:00' },
  { id: 'w2', name: '品牌故事介绍', type: '自定义网页', cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=brand%20story%20web%20cover&image_size=square', summary: '洋湖水街品牌故事', link: '', content: '洋湖水街，专注品质生活20年...', groupId: 'g3', groupName: '品牌形象', operator: '管理员', createTime: '2026-02-15 14:30:00' },
  { id: 'w3', name: '会员权益说明', type: '自定义网页', cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vip%20benefits%20web%20cover&image_size=square', summary: '会员专享权益详细介绍', link: '', content: '作为泓盈会员，您可享受以下权益...', groupId: 'g5', groupName: '导购培训', operator: '管理员', createTime: '2026-04-10 09:15:00' },
  { id: 'w4', name: '夏季新品上市', type: '外链网页', cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=summer%20new%20arrivals%20web%20cover&image_size=square', summary: '夏季新品上市，抢先看', link: 'https://example.com/summer-new', content: '', groupId: 'g2', groupName: '商品推广', operator: '管理员', createTime: '2026-06-20 11:00:00' },
])

const webFilter = reactive({ name: '', type: '' })
const selectedWebIds = ref<string[]>([])

const filteredWebMaterials = computed(() => {
  let list = webMaterials.value
  if (currentGroup.value !== 'all') {
    list = list.filter(m => m.groupId === currentGroup.value)
  }
  if (webFilter.name) list = list.filter(m => m.name.includes(webFilter.name))
  if (webFilter.type) list = list.filter(m => m.type === webFilter.type)
  return list
})

function handleAddWeb() {
  ElMessage.info('请在外部页面创建网页素材')
}
function handleViewWeb(row: MaterialWebItem) {
  ElMessageBox.alert(row.type === '外链网页' ? '外链地址：' + row.link : '正文内容：' + row.content, row.name)
}
function handleEditWeb(row: MaterialWebItem) {
  ElMessageBox.prompt('修改网页标题', '编辑：' + row.name, { inputValue: row.name }).then(({ value }) => {
    row.name = value
    ElMessage.success('修改成功')
  }).catch(() => {})
}
function handleDeleteWeb(row: MaterialWebItem) {
  ElMessageBox.confirm('确认删除【' + row.name + '】吗？', '提示', { type: 'warning' })
    .then(() => {
      webMaterials.value = webMaterials.value.filter(m => m.id !== row.id)
      ElMessage.success('删除成功')
    }).catch(() => {})
}
function handleBatchWeb(cmd: string) {
  if (!selectedWebIds.value.length) { ElMessage.warning('请先选择素材'); return }
  if (cmd === 'delete') {
    ElMessageBox.confirm('确认删除选中的 ' + selectedWebIds.value.length + ' 条素材吗？', '批量删除', { type: 'warning' })
      .then(() => {
        webMaterials.value = webMaterials.value.filter(m => !selectedWebIds.value.includes(m.id))
        selectedWebIds.value = []
        ElMessage.success('批量删除成功')
      }).catch(() => {})
  } else if (cmd === 'move') {
    moveDialogVisible.value = true
    moveForm.type = 'web'
  }
}

// ================= 小程序素材 =================
interface MaterialMiniappItem {
  id: string; name: string; appid: string; path: string; cover: string;
  groupId: string; groupName: string; operator: string; createTime: string
}

const miniappMaterials = ref<MaterialMiniappItem[]>([
  { id: 'm1', name: '会员中心小程序', appid: 'wx1234567890abcdef', path: 'pages/member/index', cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mini%20program%20member%20center%20cover&image_size=square', groupId: 'g3', groupName: '品牌形象', operator: '管理员', createTime: '2026-01-10 10:00:00' },
  { id: 'm2', name: '积分商城小程序', appid: 'wx1234567890abcdef', path: 'pages/mall/index', cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mini%20program%20points%20mall%20cover&image_size=square', groupId: 'g2', groupName: '商品推广', operator: '管理员', createTime: '2026-03-15 14:20:00' },
  { id: 'm3', name: '优惠券领取小程序', appid: 'wx1234567890abcdef', path: 'pages/coupon/index', cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mini%20program%20coupon%20cover&image_size=square', groupId: 'g1', groupName: '节日活动', operator: '管理员', createTime: '2026-05-20 09:30:00' },
])

const miniappFilter = reactive({ name: '' })
const selectedMiniappIds = ref<string[]>([])

const filteredMiniappMaterials = computed(() => {
  let list = miniappMaterials.value
  if (currentGroup.value !== 'all') {
    list = list.filter(m => m.groupId === currentGroup.value)
  }
  if (miniappFilter.name) list = list.filter(m => m.name.includes(miniappFilter.name))
  return list
})

function handleAddMiniapp() {
  ElMessage.info('请在外部页面创建小程序素材')
}
function handleViewMiniapp(row: MaterialMiniappItem) {
  ElMessageBox.alert('小程序appid：' + row.appid + '\n小程序路径：' + row.path, row.name)
}
function handleEditMiniapp(row: MaterialMiniappItem) {
  ElMessageBox.prompt('修改小程序标题', '编辑：' + row.name, { inputValue: row.name }).then(({ value }) => {
    row.name = value
    ElMessage.success('修改成功')
  }).catch(() => {})
}
function handleDeleteMiniapp(row: MaterialMiniappItem) {
  ElMessageBox.confirm('确认删除【' + row.name + '】吗？', '提示', { type: 'warning' })
    .then(() => {
      miniappMaterials.value = miniappMaterials.value.filter(m => m.id !== row.id)
      ElMessage.success('删除成功')
    }).catch(() => {})
}
function handleBatchMiniapp(cmd: string) {
  if (!selectedMiniappIds.value.length) { ElMessage.warning('请先选择素材'); return }
  if (cmd === 'delete') {
    ElMessageBox.confirm('确认删除选中的 ' + selectedMiniappIds.value.length + ' 条素材吗？', '批量删除', { type: 'warning' })
      .then(() => {
        miniappMaterials.value = miniappMaterials.value.filter(m => !selectedMiniappIds.value.includes(m.id))
        selectedMiniappIds.value = []
        ElMessage.success('批量删除成功')
      }).catch(() => {})
  } else if (cmd === 'move') {
    moveDialogVisible.value = true
    moveForm.type = 'miniapp'
  }
}

// 查看和下载功能（手册要求的查看/下载操作）
function handleViewText(row: MaterialTextItem) {
  ElMessageBox.alert('所属分组：' + row.groupName + '\n素材名称：' + row.name + '\n内容：' + row.content, '查看文本素材')
}
function handleViewImage(row: MaterialImageItem) {
  ElMessageBox.alert('所属分组：' + row.groupName + '\n图片名称：' + row.name, '查看图片素材')
}
function handleViewVideo(row: MaterialVideoItem) {
  ElMessageBox.alert('所属分组：' + row.groupName + '\n视频标题：' + row.name + '\n视频描述：' + row.description, '查看视频素材')
}
function handleDownloadVideo(row: MaterialVideoItem) {
  ElMessage.success('正在下载视频：' + row.name)
}

// ================= 批量移动 =================
const moveDialogVisible = ref(false)
const moveForm = reactive({ groupId: '', type: 'text' })

function handleSubmitMove() {
  if (!moveForm.groupId) { ElMessage.warning('请选择目标分组'); return }
  const targetGroup = groups.value.find(g => g.id === moveForm.groupId)
  if (!targetGroup) { ElMessage.error('分组不存在'); return }

  if (moveForm.type === 'text') {
    textMaterials.value.forEach(m => {
      if (selectedTextIds.value.includes(m.id)) {
        m.groupId = targetGroup.id
        m.groupName = targetGroup.name
      }
    })
    selectedTextIds.value = []
  } else if (moveForm.type === 'image') {
    imageMaterials.value.forEach(m => {
      if (selectedImageIds.value.includes(m.id)) {
        m.groupId = targetGroup.id
        m.groupName = targetGroup.name
      }
    })
    selectedImageIds.value = []
  } else if (moveForm.type === 'video') {
    videoMaterials.value.forEach(m => {
      if (selectedVideoIds.value.includes(m.id)) {
        m.groupId = targetGroup.id
        m.groupName = targetGroup.name
      }
    })
    selectedVideoIds.value = []
  } else if (moveForm.type === 'web') {
    webMaterials.value.forEach(m => {
      if (selectedWebIds.value.includes(m.id)) {
        m.groupId = targetGroup.id
        m.groupName = targetGroup.name
      }
    })
    selectedWebIds.value = []
  } else if (moveForm.type === 'miniapp') {
    miniappMaterials.value.forEach(m => {
      if (selectedMiniappIds.value.includes(m.id)) {
        m.groupId = targetGroup.id
        m.groupName = targetGroup.name
      }
    })
    selectedMiniappIds.value = []
  }
  ElMessage.success(`已移动到【${targetGroup.name}】`)
  moveDialogVisible.value = false
}

// ================= 导购端演示数据 =================
const guideDemos = [
  {
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mobile%20phone%20showing%20material%20center%20ui%20clean&image_size=portrait_4_3',
    title: '步骤1：进入素材中心',
    desc: '导购在企业微信工作台点击"素材中心"图标即可进入'
  },
  {
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mobile%20phone%20material%20list%20view%20cards&image_size=portrait_4_3',
    title: '步骤2：浏览素材',
    desc: '支持分类浏览、搜索关键词、按分组筛选，快速定位所需素材'
  },
  {
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mobile%20phone%20share%20material%20to%20wechat&image_size=portrait_4_3',
    title: '步骤3：一键分享',
    desc: '选中素材后可直接发送给微信好友或会员群，操作简单快捷'
  }
]

// 通用操作
function handleSearch() { ElMessage.success('筛选成功') }
function handleReset() {
  textFilter.name = ''; textFilter.type = ''
  imageFilter.name = ''; imageFilter.type = ''
  videoFilter.name = ''; videoFilter.type = ''
  ElMessage.success('已重置')
}
</script>

<style scoped lang="scss">
.material-center {
  padding: 20px;
  background: #f5f7fa;
  min-height: calc(100vh - 140px);
}

.page-header {
  margin-bottom: 16px;
  h2 { margin: 0 0 8px; color: #303133; }
  .desc { color: #909399; font-size: 14px; margin: 0; }
}

.material-layout {
  display: flex;
  gap: 16px;
  min-height: 600px;
}

.group-sidebar {
  width: 220px;
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);

  .sidebar-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
    h3 { margin: 0; font-size: 16px; color: #303133; }
  }

  .sidebar-search { margin-bottom: 12px; }

  .group-list {
    .group-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px 12px;
      margin-bottom: 4px;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.2s;

      &:hover { background: #f5f7fa; }
      &.active { background: #ecf5ff; color: #409eff; }

      .group-info { display: flex; align-items: center; gap: 8px; }
      .group-name { font-size: 14px; }
      .group-count {
        font-size: 12px;
        color: #909399;
        background: #f0f2f5;
        padding: 2px 8px;
        border-radius: 10px;
      }
      .group-actions {
        display: none;
        gap: 4px;
        .el-icon { cursor: pointer; color: #909399; }
      }
      &:hover .group-actions { display: flex; }
    }
  }
}

.material-main {
  flex: 1;
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);

  .tab-badge { margin-left: 4px; }

  .toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 0;
    border-bottom: 1px solid #ebeef5;
    margin-bottom: 12px;
    flex-wrap: wrap;
    gap: 10px;

    .filter-area { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
    .action-area { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
  }
}

// 导购端使用说明
.guide-content {
  .guide-step {
    .step-item {
      display: flex;
      gap: 16px;
      padding: 12px 0;
      border-bottom: 1px dashed #ebeef5;

      &:last-child { border-bottom: none; }

      .step-num {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        background: #409eff;
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        flex-shrink: 0;
      }
      .step-desc h4 { margin: 0 0 4px; color: #303133; }
      .step-desc p { margin: 0; color: #606266; font-size: 14px; }
    }
  }

  .guide-steps { padding: 16px 0; }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-weight: bold;
  }

  .demo-row {
    padding: 20px 0;
    .demo-item {
      text-align: center;
      .demo-image {
        width: 100%;
        height: 260px;
        border-radius: 8px;
        margin-bottom: 12px;
        background: #f5f7fa;
      }
      .demo-title { font-weight: bold; color: #303133; margin-bottom: 4px; }
      .demo-desc { color: #606266; font-size: 13px; }
    }
  }
}

.pagination-container {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}
</style>
