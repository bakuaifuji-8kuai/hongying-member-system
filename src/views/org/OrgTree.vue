<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">组织架构</h2>
      <p class="page-subtitle">管理商业体 · 楼栋 · 楼层 · 门店四级组织架构</p>
    </div>

    <div class="org-layout">
      <!-- 左侧树形结构 -->
      <div class="tree-panel">
        <div class="tree-toolbar">
          <el-input
            v-model="treeFilter"
            placeholder="搜索节点名称"
            clearable
            :prefix-icon="Search"
            size="default"
          />
          <div class="toolbar-actions">
            <el-button size="default" :icon="Plus" type="primary" @click="handleAddRoot">新增商业体</el-button>
            <el-button size="default" :icon="Refresh" @click="handleExpandAll">全部展开</el-button>
          </div>
        </div>
        <div class="tree-stats">
          <el-tag type="info" size="small">商业体 {{ stats.commercial }}</el-tag>
          <el-tag type="success" size="small">楼栋 {{ stats.building }}</el-tag>
          <el-tag type="warning" size="small">楼层 {{ stats.floor }}</el-tag>
          <el-tag type="primary" size="small">门店 {{ stats.store }}</el-tag>
        </div>
        <el-tree
          ref="treeRef"
          :data="treeData"
          node-key="id"
          :props="treeProps"
          :expand-on-click-node="false"
          :default-expand-all="true"
          :filter-node-method="filterNode"
          highlight-current
          :expand-icon="ExpandIcon"
          @node-click="handleNodeClick"
        >
          <template #default="{ node, data }">
            <div class="custom-node" @click.stop="selectNode(data)" @dblclick="handleEdit(data)">
              <span class="node-icon">
                <el-icon v-if="data.type === 'commercial'" color="#6366f1"><OfficeBuilding /></el-icon>
                <el-icon v-if="data.type === 'building'" color="#8b5cf6"><FolderOpened /></el-icon>
                <el-icon v-else-if="data.type === 'floor'" color="#10b981"><Grid /></el-icon>
                <el-icon v-else color="#f59e0b"><Shop /></el-icon>
              </span>
              <span class="node-label">{{ data.label }}</span>
              <template v-if="data.type === 'store'">
                <el-tag v-if="data.businessType" size="small" type="info" class="node-business">{{ data.businessType }}</el-tag>
                <el-tag v-if="data.leaseStart" size="small" :type="isLeaseExpiring(data) ? 'danger' : 'success'" class="node-lease">
                  {{ data.leaseStart.slice(5) }}~{{ data.leaseEnd.slice(5) }}
                </el-tag>
              </template>
              <el-tag
                v-if="data.type !== 'store' && data.status === 'active'"
                size="small"
                type="success"
                class="node-status"
              >营业中</el-tag>
              <el-tag
                v-else-if="data.type !== 'store' && data.status === 'closed'"
                size="small"
                type="danger"
                class="node-status"
              >已停业</el-tag>
            </div>
          </template>
        </el-tree>
      </div>

      <!-- 右侧详情面板 -->
      <div class="detail-panel">
        <template v-if="selectedNode">
          <div class="detail-header">
            <div class="detail-title-area">
              <h3 class="detail-title">
                <el-icon v-if="selectedNode.type === 'commercial'" color="#6366f1"><OfficeBuilding /></el-icon>
                <el-icon v-else-if="selectedNode.type === 'building'" color="#8b5cf6"><Building /></el-icon>
                <el-icon v-else-if="selectedNode.type === 'floor'" color="#10b981"><Layers /></el-icon>
                <el-icon v-else color="#f59e0b"><Shop /></el-icon>
                {{ typeLabelMap[selectedNode.type] }}详情
              </h3>
              <el-tag v-if="selectedNode.status === 'active'" type="success">营业中</el-tag>
              <el-tag v-else type="danger">已停业</el-tag>
            </div>
            <div class="detail-actions">
              <el-button type="primary" :icon="Edit" @click="handleEdit(selectedNode)">编辑</el-button>
              <el-button v-if="canAddChild(selectedNode)" :icon="Plus" @click="handleAddChild(selectedNode)">新增子节点</el-button>
              <el-button v-if="selectedNode.type !== 'commercial'" type="danger" :icon="Delete" @click="handleDelete(selectedNode)">删除</el-button>
            </div>
          </div>

          <div class="detail-body">
            <el-descriptions :column="2" border>
              <el-descriptions-item label="名称">{{ selectedNode.label }}</el-descriptions-item>
              <el-descriptions-item label="编号">{{ selectedNode.code || '-' }}</el-descriptions-item>
              <el-descriptions-item label="类型">{{ typeLabelMap[selectedNode.type] }}</el-descriptions-item>
              <el-descriptions-item label="状态">
                <el-tag :type="selectedNode.status === 'active' ? 'success' : 'danger'">
                  {{ selectedNode.status === 'active' ? '营业中' : '已停业' }}
                </el-tag>
              </el-descriptions-item>

              <!-- 门店特有字段 -->
              <template v-if="selectedNode.type === 'store'">
                <el-descriptions-item label="所属商业体">{{ getCommercialPath(selectedNode).join(' / ') }}</el-descriptions-item>
                <el-descriptions-item label="所属楼层">{{ getFloorPath(selectedNode) }}</el-descriptions-item>
                <el-descriptions-item label="业态">
                  <el-tag v-if="selectedNode.businessType" type="info">{{ selectedNode.businessType }}</el-tag>
                  <span v-else class="empty-tip">未设置</span>
                </el-descriptions-item>
                <el-descriptions-item label="租期">
                  <template v-if="selectedNode.leaseStart">
                    {{ selectedNode.leaseStart }} ~ {{ selectedNode.leaseEnd }}
                    <el-tag v-if="isLeaseExpiring(selectedNode)" type="danger" size="small" style="margin-left: 8px">即将到期</el-tag>
                    <el-tag v-else-if="isLeaseExpired(selectedNode)" type="warning" size="small" style="margin-left: 8px">已过期</el-tag>
                  </template>
                  <span v-else class="empty-tip">未设置</span>
                </el-descriptions-item>
                <el-descriptions-item label="负责人">{{ selectedNode.manager || '-' }}</el-descriptions-item>
                <el-descriptions-item label="联系电话">{{ selectedNode.phone || '-' }}</el-descriptions-item>
                <el-descriptions-item label="详细地址" :span="2">{{ selectedNode.storeAddress || '-' }}</el-descriptions-item>
                <el-descriptions-item label="经纬度" :span="2">
                  {{ (selectedNode.longitude !== undefined && selectedNode.latitude !== undefined) ? `${selectedNode.longitude}, ${selectedNode.latitude}` : '-' }}
                </el-descriptions-item>
              </template>

              <!-- 楼层特有 -->
              <template v-else-if="selectedNode.type === 'floor'">
                <el-descriptions-item label="楼层编号">{{ selectedNode.floorNo || '-' }}</el-descriptions-item>
                <el-descriptions-item label="面积">{{ selectedNode.area || '-' }} m²</el-descriptions-item>
              </template>

              <!-- 楼栋特有 -->
              <template v-else-if="selectedNode.type === 'building'">
                <el-descriptions-item label="楼栋编号">{{ selectedNode.buildingNo || '-' }}</el-descriptions-item>
                <el-descriptions-item label="楼层数">{{ selectedNode.floorCount || '-' }}</el-descriptions-item>
              </template>

              <!-- 商业体特有 -->
              <template v-else-if="selectedNode.type === 'commercial'">
                <el-descriptions-item label="地址" :span="2">{{ selectedNode.address || '-' }}</el-descriptions-item>
                <el-descriptions-item label="经纬度" :span="2">
                  {{ (selectedNode.longitude !== undefined && selectedNode.latitude !== undefined) ? `${selectedNode.longitude}, ${selectedNode.latitude}` : '-' }}
                </el-descriptions-item>
              </template>

              <el-descriptions-item label="创建时间" :span="selectedNode.type === 'store' ? 2 : (selectedNode.type === 'commercial' ? 1 : 2)">
                {{ selectedNode.createTime || '-' }}
              </el-descriptions-item>
            </el-descriptions>

            <!-- 子节点统计 -->
            <div v-if="getChildCount(selectedNode) > 0" class="children-section">
              <h4 class="section-title">子节点列表（{{ getChildCount(selectedNode) }}）</h4>
              <el-table :data="getChildren(selectedNode)" border stripe size="small">
                <el-table-column type="index" label="序号" width="60" align="center" />
                <el-table-column label="名称" prop="label" min-width="160" />
                <el-table-column label="类型" width="100" align="center">
                  <template #default="{ row }">{{ typeLabelMap[row.type] }}</template>
                </el-table-column>
                <el-table-column label="状态" width="100" align="center">
                  <template #default="{ row }">
                    <el-tag :type="row.status === 'active' ? 'success' : 'danger'" size="small">
                      {{ row.status === 'active' ? '营业中' : '已停业' }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column v-if="selectedNode.type !== 'store'" label="操作" width="140" align="center">
                  <template #default="{ row }">
                    <el-button type="primary" link size="small" @click="selectNode(row)">查看</el-button>
                    <el-button type="warning" link size="small" @click="handleEdit(row)">编辑</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </div>
        </template>

        <!-- 未选中提示 -->
        <div v-else class="empty-detail">
          <el-icon :size="64" color="#c0c4cc"><Tree /></el-icon>
          <p>请从左侧选择一个节点查看详情</p>
        </div>
      </div>
    </div>

    <!-- 编辑/新增弹窗 -->
    <el-dialog
      v-model="formVisible"
      :title="formMode === 'add' ? '新增' + typeLabelMap[formData.type] : '编辑' + typeLabelMap[formData.type]"
      width="600px"
      :close-on-click-modal="false"
      destroy-on-close
    >
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="100px">
        <el-form-item label="名称" prop="label">
          <el-input v-model="formData.label" placeholder="请输入名称" />
        </el-form-item>
        <el-form-item label="编号" prop="code">
          <el-input v-model="formData.code" placeholder="请输入编号（选填）" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="formData.status">
            <el-radio value="active">营业中</el-radio>
            <el-radio value="closed">已停业</el-radio>
          </el-radio-group>
        </el-form-item>

        <!-- 商业体 -->
        <template v-if="formData.type === 'commercial'">
          <el-form-item label="地址" prop="address">
            <el-input v-model="formData.address" placeholder="请输入商业体地址" />
          </el-form-item>
          <el-form-item label="经度" prop="longitude">
            <el-input-number v-model="formData.longitude" :min="-180" :max="180" :precision="6" :step="0.0001" placeholder="如：112.942100" style="width: 100%" />
          </el-form-item>
          <el-form-item label="纬度" prop="latitude">
            <el-input-number v-model="formData.latitude" :min="-90" :max="90" :precision="6" :step="0.0001" placeholder="如：28.146200" style="width: 100%" />
          </el-form-item>
        </template>

        <!-- 楼栋 -->
        <template v-if="formData.type === 'building'">
          <el-form-item label="楼栋编号" prop="buildingNo">
            <el-input v-model="formData.buildingNo" placeholder="如：A座" />
          </el-form-item>
          <el-form-item label="楼层数" prop="floorCount">
            <el-input-number v-model="formData.floorCount" :min="1" :max="30" />
          </el-form-item>
        </template>

        <!-- 楼层 -->
        <template v-if="formData.type === 'floor'">
          <el-form-item label="楼层编号" prop="floorNo">
            <el-input v-model="formData.floorNo" placeholder="如：F1" />
          </el-form-item>
          <el-form-item label="面积(m²)" prop="area">
            <el-input-number v-model="formData.area" :min="0" :max="10000" />
          </el-form-item>
        </template>

        <!-- 门店（8/19 新增：业态 + 租期） -->
        <template v-if="formData.type === 'store'">
          <el-form-item label="业态" prop="businessType">
            <el-select v-model="formData.businessType" placeholder="请选择业态" style="width: 100%">
              <el-option-group label="餐饮">
                <el-option label="中式正餐" value="中式正餐" />
                <el-option label="西式正餐" value="西式正餐" />
                <el-option label="快餐小吃" value="快餐小吃" />
                <el-option label="饮品甜点" value="饮品甜点" />
                <el-option label="火锅烧烤" value="火锅烧烤" />
              </el-option-group>
              <el-option-group label="零售">
                <el-option label="美妆护肤" value="美妆护肤" />
                <el-option label="服饰鞋包" value="服饰鞋包" />
                <el-option label="数码家电" value="数码家电" />
                <el-option label="超市精品" value="超市精品" />
              </el-option-group>
              <el-option-group label="生活服务">
                <el-option label="休闲娱乐" value="休闲娱乐" />
                <el-option label="教育培训" value="教育培训" />
                <el-option label="医疗健康" value="医疗健康" />
              </el-option-group>
            </el-select>
          </el-form-item>
          <el-form-item label="租期" prop="leaseRange">
            <el-date-picker
              v-model="formData.leaseRange"
              type="daterange"
              range-separator="至"
              start-placeholder="起租日期"
              end-placeholder="到期日期"
              value-format="YYYY-MM-DD"
              style="width: 100%"
            />
          </el-form-item>
          <el-form-item label="负责人" prop="manager">
            <el-input v-model="formData.manager" placeholder="请输入负责人姓名" />
          </el-form-item>
          <el-form-item label="联系电话" prop="phone">
            <el-input v-model="formData.phone" placeholder="请输入联系电话" />
          </el-form-item>
          <el-form-item label="详细地址" prop="storeAddress">
            <el-input v-model="formData.storeAddress" placeholder="如：长沙市岳麓区河西商圈洋湖水街A座1F-01号" />
          </el-form-item>
          <el-form-item label="经度" prop="longitude">
            <el-input-number v-model="formData.longitude" :min="-180" :max="180" :precision="6" :step="0.0001" placeholder="如：112.942100" style="width: 100%" />
          </el-form-item>
          <el-form-item label="纬度" prop="latitude">
            <el-input-number v-model="formData.latitude" :min="-90" :max="90" :precision="6" :step="0.0001" placeholder="如：28.146200" style="width: 100%" />
          </el-form-item>
        </template>
      </el-form>
      <template #footer>
        <el-button @click="formVisible = false">取消</el-button>
        <el-button type="primary" @click="handleFormSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch, h } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import {
  Search, Plus, Refresh, Edit, Delete, Share,
  OfficeBuilding, FolderOpened, Grid, Shop
} from '@element-plus/icons-vue'

// ---------- 类型定义 ----------
interface OrgNode {
  id: string
  label: string
  type: 'commercial' | 'building' | 'floor' | 'store'
  code?: string
  status: 'active' | 'closed'
  children?: OrgNode[]
  // 门店特有
  businessType?: string
  leaseStart?: string
  leaseEnd?: string
  manager?: string
  phone?: string
  storeAddress?: string
  // 楼层
  floorNo?: string
  area?: number
  // 楼栋
  buildingNo?: string
  floorCount?: number
  // 商业体
  address?: string
  longitude?: number
  latitude?: number
  createTime?: string
}

// ---------- 图标 ----------
const ExpandIcon = {
  render(props: any) {
    return h('span', { class: 'expand-icon' }, h(props.expanded ? Refresh : Plus))
  }
}

// ---------- 树形数据 ----------
const now = () => new Date().toISOString().slice(0, 19).replace('T', ' ')
const today = () => new Date().toISOString().slice(0, 10)
const plusYears = (date: string, y: number) => {
  const d = new Date(date); d.setFullYear(d.getFullYear() + y); return d.toISOString().slice(0, 10)
}

const treeData = ref<OrgNode[]>([
  {
    id: 'org-kaide', label: '洋湖水街商业体', type: 'commercial', code: 'COM-001', status: 'active',
    address: '湖南省长沙市岳麓区河西商圈', longitude: 112.9421, latitude: 28.1462, createTime: '2025-01-01 00:00:00',
    children: [
      {
        id: 'org-kaide-a', label: 'A座', type: 'building', code: 'BD-A01', status: 'active', buildingNo: 'A座', floorCount: 8, createTime: '2025-01-01 00:00:00',
        children: [
          {
            id: 'org-kaide-a-f1', label: '1F', type: 'floor', code: 'FL-A01-1F', status: 'active', floorNo: '1F', area: 1800,
            children: [
              { id: 'org-kaide-a-f1-01', label: '洋湖水街-瑞幸咖啡', type: 'store', code: 'ST-001', status: 'active', businessType: '饮品甜点', leaseStart: '2025-01-15', leaseEnd: '2027-01-14', manager: '张伟', phone: '400-888-0001', storeAddress: '长沙市岳麓区河西商圈洋湖水街A座1F-01号', longitude: 112.9418, latitude: 28.1465, createTime: '2025-01-15 09:00:00' },
              { id: 'org-kaide-a-f1-02', label: '洋湖水街-喜茶', type: 'store', code: 'ST-003', status: 'active', businessType: '饮品甜点', leaseStart: '2025-05-20', leaseEnd: '2027-05-19', manager: '王芳', phone: '400-888-0003', storeAddress: '长沙市岳麓区河西商圈洋湖水街A座1F-03号', longitude: 112.9424, latitude: 28.146, createTime: '2025-05-20 08:30:00' },
            ]
          },
          {
            id: 'org-kaide-a-f2', label: '2F', type: 'floor', code: 'FL-A01-2F', status: 'active', floorNo: '2F', area: 2200,
            children: [
              { id: 'org-kaide-a-f2-01', label: '洋湖水街-海底捞火锅', type: 'store', code: 'ST-002', status: 'active', businessType: '火锅烧烤', leaseStart: '2025-03-15', leaseEnd: '2026-09-14', manager: '李娜', phone: '400-888-0002', storeAddress: '长沙市岳麓区河西商圈洋湖水街A座2F-01号', longitude: 112.9419, latitude: 28.1463, createTime: '2025-03-15 10:00:00' },
            ]
          }
        ]
      },
      {
        id: 'org-kaide-b', label: 'B座', type: 'building', code: 'BD-B01', status: 'active', buildingNo: 'B座', floorCount: 12, createTime: '2025-01-01 00:00:00',
        children: [
          {
            id: 'org-kaide-b-f1', label: '1F', type: 'floor', code: 'FL-B01-1F', status: 'active', floorNo: '1F', area: 2000,
            children: [
              { id: 'org-kaide-b-f1-01', label: '洋湖水街-屈臣氏', type: 'store', code: 'ST-006', status: 'active', businessType: '美妆护肤', leaseStart: '2025-02-01', leaseEnd: '2027-01-31', manager: '赵磊', phone: '400-888-0006', storeAddress: '长沙市岳麓区河西商圈洋湖水街B座1F-06号', longitude: 112.9426, latitude: 28.1461, createTime: '2025-02-01 09:00:00' },
              { id: 'org-kaide-b-f1-02', label: '洋湖水街-优衣库', type: 'store', code: 'ST-007', status: 'active', businessType: '服饰鞋包', leaseStart: '2025-04-01', leaseEnd: '2027-03-31', manager: '孙丽', phone: '400-888-0007', storeAddress: '长沙市岳麓区河西商圈洋湖水街B座1F-07号', longitude: 112.9428, latitude: 28.1464, createTime: '2025-04-01 09:00:00' },
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'org-bixiang', label: '天心阁古玩城商业体', type: 'commercial', code: 'COM-002', status: 'active',
    address: '湖南省长沙市天心区白沙路', longitude: 112.9829, latitude: 28.1831, createTime: '2025-01-01 00:00:00',
    children: [
      {
        id: 'org-bixiang-a', label: 'A栋', type: 'building', code: 'BD-C01', status: 'active', buildingNo: 'A栋', floorCount: 4, createTime: '2025-01-01 00:00:00',
        children: [
          {
            id: 'org-bixiang-a-f1', label: '1F', type: 'floor', code: 'FL-C01-1F', status: 'active', floorNo: '1F', area: 1500,
            children: [
              { id: 'org-bixiang-a-f1-01', label: '天心阁古玩城-吉野家', type: 'store', code: 'ST-004', status: 'active', businessType: '快餐小吃', leaseStart: '2025-07-01', leaseEnd: '2026-06-30', manager: '刘强', phone: '400-888-0004', storeAddress: '长沙市天心区白沙路天心阁古玩城A栋1F-04号', longitude: 112.9826, latitude: 28.1834, createTime: '2025-07-01 14:00:00' },
              { id: 'org-bixiang-a-f1-02', label: '天心阁古玩城-CoCo都可茶饮', type: 'store', code: 'ST-005', status: 'closed', businessType: '饮品甜点', leaseStart: '2025-09-10', leaseEnd: '2026-03-09', manager: '陈静', phone: '400-888-0005', storeAddress: '长沙市天心区白沙路天心阁古玩城A栋1F-05号', longitude: 112.9831, latitude: 28.1829, createTime: '2025-09-10 11:00:00' },
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'org-taiping', label: '太平老街商业体', type: 'commercial', code: 'COM-003', status: 'active',
    address: '湖南省长沙市天心区太平街', longitude: 112.9759, latitude: 28.1948, createTime: '2025-01-01 00:00:00',
    children: [
      {
        id: 'org-taiping-a', label: 'A栋', type: 'building', code: 'BD-T01', status: 'active', buildingNo: 'A栋', floorCount: 2, createTime: '2025-01-01 00:00:00',
        children: [
          {
            id: 'org-taiping-a-f1', label: '1F', type: 'floor', code: 'FL-T01-1F', status: 'active', floorNo: '1F', area: 1200,
            children: [
              { id: 'org-taiping-a-f1-01', label: '太平老街-茶颜悦色', type: 'store', code: 'ST-T01', status: 'active', businessType: '饮品甜点', leaseStart: '2025-03-01', leaseEnd: '2027-02-28', manager: '周敏', phone: '400-888-0101', storeAddress: '长沙市天心区太平街主街1F-01号', longitude: 112.9756, latitude: 28.1952, createTime: '2025-03-01 10:00:00' },
              { id: 'org-taiping-a-f1-02', label: '太平老街-文和友臭豆腐', type: 'store', code: 'ST-T02', status: 'active', businessType: '快餐小吃', leaseStart: '2025-04-15', leaseEnd: '2027-04-14', manager: '李强', phone: '400-888-0102', storeAddress: '长沙市天心区太平街主街1F-08号', longitude: 112.9761, latitude: 28.1945, createTime: '2025-04-15 09:30:00' },
            ]
          }
        ]
      }
    ]
  }
])

// ---------- 工具方法 ----------
const typeLabelMap: Record<OrgNode['type'], string> = {
  commercial: '商业体', building: '楼栋', floor: '楼层', store: '门店'
}

const treeProps = { children: 'children', label: 'label' }

const treeFilter = ref('')
const treeRef = ref()
watch(treeFilter, (val) => { treeRef.value?.filter(val) })
function filterNode(value: string, data: OrgNode) {
  if (!value) return true
  return data.label.includes(value) || (data.code || '').includes(value) || (data.businessType || '').includes(value)
}

function isLeaseExpiring(data: OrgNode): boolean {
  if (!data.leaseEnd) return false
  const end = new Date(data.leaseEnd)
  const now = new Date()
  const diff = (end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
  return diff > 0 && diff <= 30
}
function isLeaseExpired(data: OrgNode): boolean {
  if (!data.leaseEnd) return false
  return new Date(data.leaseEnd) < new Date()
}

// ---------- 统计 ----------
const stats = computed(() => {
  const count = { commercial: 0, building: 0, floor: 0, store: 0 }
  function walk(nodes: OrgNode[]) {
    nodes.forEach(n => {
      count[n.type]++
      if (n.children) walk(n.children)
    })
  }
  walk(treeData.value)
  return count
})

// ---------- 节点操作 ----------
function findNode(id: string, nodes: OrgNode[] = treeData.value): OrgNode | null {
  for (const n of nodes) {
    if (n.id === id) return n
    if (n.children) {
      const r = findNode(id, n.children)
      if (r) return r
    }
  }
  return null
}
function findParent(id: string, nodes: OrgNode[] = treeData.value, parent: OrgNode | null = null): OrgNode | null {
  for (const n of nodes) {
    if (n.id === id) return parent
    if (n.children) {
      const r = findParent(id, n.children, n)
      if (r || n.children.some(c => c.id === id)) return r || n
    }
  }
  return null
}
function getChildren(node: OrgNode): OrgNode[] { return node.children || [] }
function getChildCount(node: OrgNode): number { return node.children?.length || 0 }
function getCommercialPath(node: OrgNode): string[] {
  const path: string[] = []
  let cur: OrgNode | null = node
  while (cur) {
    if (cur.type === 'commercial') path.unshift(cur.label)
    const p = findParent(cur.id)
    cur = p
  }
  return path
}
function getFloorPath(node: OrgNode): string {
  const path: string[] = []
  let cur: OrgNode | null = node
  while (cur) {
    if (cur.type === 'floor' || cur.type === 'building') path.unshift(cur.label)
    const p = findParent(cur.id)
    cur = p
  }
  return path.join(' / ')
}

function canAddChild(node: OrgNode): boolean {
  return node.type !== 'store'
}

const selectedNode = ref<OrgNode | null>(null)
function selectNode(node: OrgNode) { selectedNode.value = node }

function handleExpandAll() { treeRef.value?.setCurrentKey(null); selectedNode.value = null }

// ---------- 表单 ----------
const formVisible = ref(false)
const formMode = ref<'add' | 'edit'>('edit')
const formRef = ref<FormInstance>()
const parentNode = ref<OrgNode | null>(null)

const defaultFormData = () => ({
  id: '', label: '', type: 'store' as OrgNode['type'],
  code: '', status: 'active' as OrgNode['status'],
  businessType: '', leaseStart: '', leaseEnd: '',
  manager: '', phone: '', storeAddress: '', floorNo: '', area: undefined as number | undefined,
  buildingNo: '', floorCount: undefined as number | undefined, address: '',
  longitude: undefined as number | undefined, latitude: undefined as number | undefined,
  leaseRange: [] as string[], createTime: now()
})
const formData = reactive(defaultFormData())

const formRules: FormRules = {
  label: [{ required: true, message: '请输入名称', trigger: 'blur' }],
  type: [{ required: true, message: '请选择类型', trigger: 'change' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }],
  businessType: [{ required: true, message: '请选择业态', trigger: 'change' }],
  leaseRange: [{
    required: true, message: '请选择租期起止日期', trigger: 'change',
    validator: (_rule, value: string[], cb) => {
      if (!value || value.length !== 2) cb(new Error('请选择完整租期')); else cb()
    }
  }],
  floorNo: [{ required: true, message: '请输入楼层编号', trigger: 'blur' }],
  area: [{ required: true, message: '请输入面积', trigger: 'blur' }],
  buildingNo: [{ required: true, message: '请输入楼栋编号', trigger: 'blur' }],
  floorCount: [{ required: true, message: '请输入楼层数', trigger: 'blur' }],
  address: [{ required: true, message: '请输入地址', trigger: 'blur' }],
  longitude: [{
    required: true, message: '请输入经度', trigger: 'blur',
    validator: (_rule, value: number | undefined, cb) => {
      if (value === undefined || value === null) cb(new Error('请输入经度'))
      else if (value < -180 || value > 180) cb(new Error('经度范围为 -180 ~ 180'))
      else cb()
    }
  }],
  latitude: [{
    required: true, message: '请输入纬度', trigger: 'blur',
    validator: (_rule, value: number | undefined, cb) => {
      if (value === undefined || value === null) cb(new Error('请输入纬度'))
      else if (value < -90 || value > 90) cb(new Error('纬度范围为 -90 ~ 90'))
      else cb()
    }
  }],
}

function handleAddRoot() {
  parentNode.value = null
  formMode.value = 'add'
  Object.assign(formData, defaultFormData(), { type: 'commercial' })
  formVisible.value = true
}
function handleAddChild(node: OrgNode) {
  parentNode.value = node
  formMode.value = 'add'
  const nextType: OrgNode['type'] =
    node.type === 'commercial' ? 'building' :
    node.type === 'building' ? 'floor' :
    node.type === 'floor' ? 'store' : 'store'
  Object.assign(formData, defaultFormData(), { type: nextType })
  formVisible.value = true
}
function handleEdit(node: OrgNode) {
  parentNode.value = findParent(node.id)
  formMode.value = 'edit'
  Object.assign(formData, {
    ...defaultFormData(),
    ...node,
    leaseRange: node.leaseStart && node.leaseEnd ? [node.leaseStart, node.leaseEnd] : [],
  })
  formVisible.value = true
}
function handleDelete(node: OrgNode) {
  const childCount = getChildCount(node)
  if (childCount > 0) {
    ElMessageBox.alert(`该节点下还有 ${childCount} 个子节点，无法直接删除。请先清空子节点。`, '提示', { type: 'warning' })
    return
  }
  ElMessageBox.confirm(`确认删除【${node.label}】吗？此操作不可恢复。`, '删除确认', { type: 'warning' })
    .then(() => {
      const parent = findParent(node.id)
      if (parent && parent.children) {
        parent.children = parent.children.filter(c => c.id !== node.id)
      } else {
        treeData.value = treeData.value.filter(c => c.id !== node.id)
      }
      if (selectedNode.value?.id === node.id) selectedNode.value = null
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handleFormSubmit() {
  formRef.value?.validate((valid) => {
    if (!valid) return
    const node: OrgNode = {
      id: formData.id || `org-${formData.type}-${Date.now()}`,
      label: formData.label,
      type: formData.type,
      code: formData.code || undefined,
      status: formData.status,
      createTime: formData.createTime || now(),
    }
    if (formData.type === 'store') {
      node.businessType = formData.businessType
      node.leaseStart = formData.leaseRange?.[0] || formData.leaseStart || ''
      node.leaseEnd = formData.leaseRange?.[1] || formData.leaseEnd || ''
      node.manager = formData.manager || undefined
      node.phone = formData.phone || undefined
      node.storeAddress = formData.storeAddress || undefined
      node.longitude = formData.longitude
      node.latitude = formData.latitude
    }
    if (formData.type === 'floor') {
      node.floorNo = formData.floorNo; node.area = formData.area
    }
    if (formData.type === 'building') {
      node.buildingNo = formData.buildingNo; node.floorCount = formData.floorCount
    }
    if (formData.type === 'commercial') {
      node.address = formData.address
      node.longitude = formData.longitude
      node.latitude = formData.latitude
    }

    if (formMode.value === 'add') {
      node.children = node.type !== 'store' ? [] : undefined
      if (parentNode.value) {
        parentNode.value.children = parentNode.value.children || []
        parentNode.value.children.push(node)
      } else {
        treeData.value.push(node)
      }
      ElMessage.success('新增成功')
    } else {
      Object.assign(findNode(formData.id)!, node)
      ElMessage.success('编辑成功')
    }
    selectedNode.value = node
    formVisible.value = false
  })
}
</script>

<style scoped>
.page-container {
  padding: 20px;
  background: #f5f7fa;
  min-height: 100%;
}
.page-header { margin-bottom: 16px; }
.page-title { font-size: 20px; font-weight: 600; color: #303133; margin: 0 0 4px; }
.page-subtitle { font-size: 13px; color: #909399; margin: 0; }

.org-layout {
  display: flex; gap: 16px; height: calc(100vh - 140px);
}
.tree-panel {
  width: 380px; flex-shrink: 0;
  background: #fff; border-radius: 8px; padding: 16px;
  display: flex; flex-direction: column; box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}
.tree-toolbar { display: flex; gap: 8px; margin-bottom: 12px; }
.tree-toolbar .el-input { flex: 1; }
.toolbar-actions { display: flex; gap: 8px; }
.tree-stats { display: flex; gap: 6px; margin-bottom: 12px; flex-wrap: wrap; }
.tree-stats .el-tag { font-size: 12px; }

.detail-panel {
  flex: 1; background: #fff; border-radius: 8px;
  display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}
.detail-header {
  display: flex; justify-content: space-between; align-items: center;
  padding: 16px 20px; border-bottom: 1px solid #ebeef5;
}
.detail-title-area { display: flex; align-items: center; gap: 10px; }
.detail-title { display: flex; align-items: center; gap: 6px; font-size: 16px; font-weight: 600; margin: 0; }
.detail-actions { display: flex; gap: 8px; }

.detail-body { flex: 1; overflow-y: auto; padding: 20px; }
.children-section { margin-top: 20px; }
.section-title { font-size: 14px; font-weight: 600; color: #606266; margin: 0 0 12px; }
.empty-tip { color: #c0c4cc; }
.empty-detail {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  flex: 1; color: #909399; gap: 12px;
}
.empty-detail p { margin: 0; font-size: 14px; }

.custom-node {
  display: flex; align-items: center; gap: 6px; padding: 4px 0; font-size: 14px;
}
.node-icon { display: inline-flex; align-items: center; }
.node-label { flex: 1; }
.node-business, .node-lease, .node-status { margin-left: 2px; }

.expand-icon { display: inline-flex; }
</style>
