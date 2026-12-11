<template>
  <div class="portal-page">
    <!-- 背景装饰 -->
    <div class="bg-decoration">
      <div class="blob blob-1" />
      <div class="blob blob-2" />
      <div class="blob blob-3" />
    </div>

    <!-- 顶部 Logo -->
    <header class="portal-header">
      <div class="logo-wrap">
        <div class="logo-icon">
          <el-icon :size="28"><Lightning /></el-icon>
        </div>
        <span class="logo-text">泓盈智慧商业</span>
      </div>
      <p class="portal-subtitle">一体化会员运营管理平台</p>
    </header>

    <!-- 三入口卡片 -->
    <main class="portal-cards">
      <!-- 后台管理系统 -->
      <div class="entry-card card-admin" @click="enterAdmin">
        <div class="card-icon-wrap admin-gradient">
          <el-icon :size="32"><Setting /></el-icon>
        </div>
        <h2 class="card-title">后台管理系统</h2>
        <p class="card-desc">集团运营管理后台，涵盖会员管理、营销运营、商品商城、结算中心等全功能模块</p>
        <div class="card-account">
          <div class="account-row">
            <span class="account-label">登录方式</span>
            <span class="account-value">直接进入</span>
          </div>
          <div class="account-row">
            <span class="account-label">权限角色</span>
            <span class="account-value">集团管理员</span>
          </div>
        </div>
        <div class="card-enter">
          <span>进入后台</span>
          <el-icon><ArrowRight /></el-icon>
        </div>
        <div class="card-glow admin-glow" />
      </div>

      <!-- 会员中心 -->
      <div class="entry-card card-member" @click="enterMember">
        <div class="card-icon-wrap member-gradient">
          <el-icon :size="32"><User /></el-icon>
        </div>
        <h2 class="card-title">会员中心</h2>
        <p class="card-desc">会员移动端应用，提供积分兑换、卡券领取、商城购物、智慧停车等会员服务</p>
        <div class="card-account">
          <div class="account-row">
            <span class="account-label">手机号</span>
            <span class="account-value">13800138000</span>
          </div>
          <div class="account-row">
            <span class="account-label">验证码</span>
            <span class="account-value">888888</span>
          </div>
        </div>
        <div class="card-enter">
          <span>进入会员中心</span>
          <el-icon><ArrowRight /></el-icon>
        </div>
        <div class="card-glow member-glow" />
      </div>

      <!-- 商家助手 -->
      <div class="entry-card card-merchant" @click="enterMerchant">
        <div class="card-icon-wrap merchant-gradient">
          <el-icon :size="32"><Shop /></el-icon>
        </div>
        <h2 class="card-title">商家助手</h2>
        <p class="card-desc">商户移动工作台，支持卡券核销、订单管理、停车券发放、销售统计等门店运营功能</p>
        <div class="card-account">
          <div class="account-row">
            <span class="account-label">商户账号</span>
            <span class="account-value">haidilao</span>
          </div>
          <div class="account-row">
            <span class="account-label">登录密码</span>
            <span class="account-value">123456</span>
          </div>
        </div>
        <div class="card-enter">
          <span>进入商家助手</span>
          <el-icon><ArrowRight /></el-icon>
        </div>
        <div class="card-glow merchant-glow" />
      </div>
    </main>

    <!-- 底部信息 -->
    <footer class="portal-footer">
      <p>泓盈商业会员运营平台 · 版本 V5.0 · 仅供演示使用</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { Lightning, Setting, User, Shop, ArrowRight } from '@element-plus/icons-vue'

const router = useRouter()

function enterAdmin() {
  router.push('/welcome')
}

function enterMember() {
  // 开发环境走本地 vite dev server；生产环境走 COS 同源子路径（相对路径，随部署域名自适应）
  if (import.meta.env.DEV) {
    window.open('http://localhost:5175', '_blank')
  } else {
    window.open('member/index.html', '_blank')
  }
}

function enterMerchant() {
  // COS XML API 域名不支持目录索引，必须带 index.html；HashRouter 已启用，刷新不再 404
  if (import.meta.env.DEV) {
    window.open('http://localhost:5174', '_blank')
  } else {
    window.open('merchant/index.html', '_blank')
  }
}
</script>

<style scoped lang="scss">
.portal-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #312e81 100%);
  position: relative;
  overflow: hidden;
  padding: 40px 20px;
}

/* ---------- 背景装饰 ---------- */
.bg-decoration {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.3;
  animation: float 8s ease-in-out infinite;
}

.blob-1 {
  width: 400px;
  height: 400px;
  background: #6366f1;
  top: -100px;
  left: -100px;
  animation-delay: 0s;
}

.blob-2 {
  width: 350px;
  height: 350px;
  background: #8b5cf6;
  bottom: -80px;
  right: -80px;
  animation-delay: 2s;
}

.blob-3 {
  width: 300px;
  height: 300px;
  background: #3b82f6;
  top: 40%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation-delay: 4s;
}

@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -30px) scale(1.05); }
  66% { transform: translate(-20px, 20px) scale(0.95); }
}

/* ---------- 顶部 Logo ---------- */
.portal-header {
  text-align: center;
  margin-bottom: 48px;
  z-index: 1;
}

.logo-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 12px;
}

.logo-icon {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  box-shadow: 0 8px 24px rgba(99, 102, 241, 0.4);
}

.logo-text {
  font-size: 32px;
  font-weight: 800;
  color: #fff;
  letter-spacing: -0.02em;
}

.portal-subtitle {
  font-size: 16px;
  color: rgba(203, 213, 225, 0.7);
  font-weight: 400;
  letter-spacing: 0.05em;
}

/* ---------- 卡片区域 ---------- */
.portal-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
  max-width: 1100px;
  width: 100%;
  z-index: 1;
}

/* ---------- 单个卡片 ---------- */
.entry-card {
  position: relative;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 20px;
  padding: 36px 28px 28px;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  overflow: hidden;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-8px);
    border-color: rgba(255, 255, 255, 0.25);
    background: rgba(255, 255, 255, 0.12);
    box-shadow: 0 20px 60px rgba(15, 23, 42, 0.4);

    .card-glow {
      opacity: 0.6;
    }

    .card-enter {
      gap: 12px;
    }
  }
}

/* ---------- 卡片图标 ---------- */
.card-icon-wrap {
  width: 64px;
  height: 64px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  margin-bottom: 20px;
  transition: transform 0.3s ease;
}

.entry-card:hover .card-icon-wrap {
  transform: scale(1.1) rotate(-5deg);
}

.admin-gradient {
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  box-shadow: 0 8px 20px rgba(99, 102, 241, 0.35);
}

.member-gradient {
  background: linear-gradient(135deg, #10b981, #059669);
  box-shadow: 0 8px 20px rgba(16, 185, 129, 0.35);
}

.merchant-gradient {
  background: linear-gradient(135deg, #f59e0b, #f97316);
  box-shadow: 0 8px 20px rgba(245, 158, 11, 0.35);
}

/* ---------- 卡片内容 ---------- */
.card-title {
  font-size: 22px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 8px;
  letter-spacing: -0.01em;
}

.card-desc {
  font-size: 14px;
  color: rgba(203, 213, 225, 0.7);
  line-height: 1.6;
  margin-bottom: 24px;
  flex: 1;
}

/* ---------- 账号信息 ---------- */
.card-account {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 20px;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.account-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 5px 0;

  &:not(:last-child) {
    margin-bottom: 4px;
  }
}

.account-label {
  font-size: 13px;
  color: rgba(148, 163, 184, 0.8);
  font-weight: 500;
}

.account-value {
  font-size: 14px;
  color: #fff;
  font-weight: 600;
  font-family: 'SF Mono', 'Fira Code', monospace;
  letter-spacing: 0.02em;
}

/* ---------- 进入按钮 ---------- */
.card-enter {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 20px;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  color: #fff;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.15);
  transition: all 0.3s ease;
}

/* ---------- 卡片光晕 ---------- */
.card-glow {
  position: absolute;
  top: -50%;
  right: -30%;
  width: 200px;
  height: 200px;
  border-radius: 50%;
  filter: blur(60px);
  opacity: 0.3;
  transition: opacity 0.4s ease;
  pointer-events: none;
}

.admin-glow {
  background: #6366f1;
}

.member-glow {
  background: #10b981;
}

.merchant-glow {
  background: #f59e0b;
}

/* ---------- 底部 ---------- */
.portal-footer {
  margin-top: 48px;
  z-index: 1;

  p {
    font-size: 13px;
    color: rgba(148, 163, 184, 0.5);
    letter-spacing: 0.05em;
  }
}

/* ---------- 响应式 ---------- */
@media (max-width: 900px) {
  .portal-cards {
    grid-template-columns: 1fr;
    max-width: 420px;
  }
}
</style>
