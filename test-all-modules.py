"""
泓盈系统全功能测试脚本
测试各模块的页面加载、新增、编辑等核心功能
"""
import json
import time
from playwright.sync_api import sync_playwright

BASE_URL = "http://localhost:5173"
RESULTS = []
SCREENSHOT_DIR = "test-screenshots"

def log_result(module, feature, status, detail=""):
    result = {"module": module, "feature": feature, "status": status, "detail": detail}
    RESULTS.append(result)
    emoji = "✅" if status == "PASS" else ("❌" if status == "FAIL" else "⚠️")
    print(f"{emoji} [{module}] {feature}: {status} {detail}")

def take_screenshot(page, name):
    try:
        page.screenshot(path=f"{SCREENSHOT_DIR}/{name}.png", full_page=False)
    except:
        pass

def wait_and_click(page, selector, timeout=3000):
    try:
        el = page.wait_for_selector(selector, timeout=timeout)
        if el:
            el.click()
            return True
    except:
        return False
    return False

def fill_field(page, label, value):
    try:
        # Try to find input by label
        page.fill(f"input[placeholder*='{label}']", str(value))
        return True
    except:
        pass
    try:
        # Try to find input by nearby text
        inputs = page.query_selector_all("input")
        for inp in inputs:
            placeholder = inp.get_attribute("placeholder") or ""
            if label in placeholder:
                inp.fill(str(value))
                return True
    except:
        pass
    return False

def test_page_access(page, route, module_name, page_name):
    """测试页面访问"""
    try:
        url = f"{BASE_URL}/#/{route}"
        page.goto(url, timeout=10000)
        page.wait_for_load_state("networkidle", timeout=8000)
        time.sleep(0.5)
        
        # Check if page loaded
        content = page.content()
        if len(content) > 1000:
            log_result(module_name, f"{page_name}-页面加载", "PASS", f"URL: {url}")
            take_screenshot(page, f"{route.replace('/', '_')}_loaded")
            return True
        else:
            log_result(module_name, f"{page_name}-页面加载", "FAIL", "页面内容为空")
            return False
    except Exception as e:
        log_result(module_name, f"{page_name}-页面加载", "FAIL", str(e)[:100])
        return False

def test_create_function(page, module_name, page_name, config):
    """测试新增功能"""
    try:
        # Click new/create button
        btn_selectors = config.get("create_btn", [
            "button:has-text('新建')",
            "button:has-text('新增')",
            "button:has-text('创建')",
            ".el-button--primary:has-text('新建')",
            ".el-button--primary:has-text('新增')",
        ])
        
        clicked = False
        for sel in btn_selectors:
            try:
                btn = page.wait_for_selector(sel, timeout=3000)
                if btn and btn.is_visible():
                    btn.click()
                    clicked = True
                    time.sleep(0.5)
                    break
            except:
                continue
        
        if not clicked:
            log_result(module_name, f"{page_name}-新增按钮", "FAIL", "找不到新增按钮")
            return False
        
        log_result(module_name, f"{page_name}-新增按钮", "PASS", "点击成功")
        take_screenshot(page, f"{config.get('route', 'unknown')}_create_dialog")
        
        # If there's a form to fill
        form_data = config.get("form_data", {})
        if form_data:
            for field_label, value in form_data.items():
                fill_field(page, field_label, value)
        
        # Submit form
        submit_selectors = config.get("submit_btn", [
            "button:has-text('确定')",
            "button:has-text('提交')",
            "button:has-text('保存')",
            ".el-dialog__footer button.el-button--primary",
        ])
        
        submitted = False
        for sel in submit_selectors:
            try:
                btn = page.wait_for_selector(sel, timeout=2000)
                if btn and btn.is_visible():
                    btn.click()
                    submitted = True
                    time.sleep(0.5)
                    break
            except:
                continue
        
        if submitted:
            log_result(module_name, f"{page_name}-提交表单", "PASS", "表单已提交")
        else:
            log_result(module_name, f"{page_name}-提交表单", "SKIP", "无提交按钮")
        
        return True
    except Exception as e:
        log_result(module_name, f"{page_name}-新增功能", "FAIL", str(e)[:100])
        return False

def test_search_function(page, module_name, page_name):
    """测试搜索功能"""
    try:
        search_btn = page.query_selector("button:has-text('搜索')") or \
                     page.query_selector("button:has-text('筛选')") or \
                     page.query_selector(".filter-bar button.el-button--primary")
        if search_btn and search_btn.is_visible():
            search_btn.click()
            time.sleep(0.3)
            log_result(module_name, f"{page_name}-搜索功能", "PASS", "搜索按钮可点击")
            return True
        else:
            log_result(module_name, f"{page_name}-搜索功能", "SKIP", "无搜索按钮")
            return False
    except Exception as e:
        log_result(module_name, f"{page_name}-搜索功能", "FAIL", str(e)[:80])
        return False

def test_table_operations(page, module_name, page_name):
    """测试表格操作（编辑、删除等）"""
    try:
        # Check if table exists
        table = page.query_selector("table.el-table") or page.query_selector(".el-table")
        if not table:
            log_result(module_name, f"{page_name}-表格显示", "SKIP", "无数据表格")
            return
        
        log_result(module_name, f"{page_name}-表格显示", "PASS", "表格存在")
        
        # Check for action buttons in table rows
        edit_btn = page.query_selector("button:has-text('编辑')") or \
                   page.query_selector("a:has-text('编辑')")
        if edit_btn and edit_btn.is_visible():
            log_result(module_name, f"{page_name}-编辑按钮", "PASS", "编辑按钮存在")
        else:
            log_result(module_name, f"{page_name}-编辑按钮", "SKIP", "无编辑按钮")
        
        delete_btn = page.query_selector("button:has-text('删除')") or \
                     page.query_selector("a:has-text('删除')")
        if delete_btn and delete_btn.is_visible():
            log_result(module_name, f"{page_name}-删除按钮", "PASS", "删除按钮存在")
        else:
            log_result(module_name, f"{page_name}-删除按钮", "SKIP", "无删除按钮")
            
    except Exception as e:
        log_result(module_name, f"{page_name}-表格操作", "FAIL", str(e)[:80])


# ============ 测试配置 ============

TEST_PAGES = [
    # 营销模块 - 商品提货券
    {
        "route": "marketing/pickup-coupon",
        "module": "营销模块",
        "page": "商品提货券",
        "config": {
            "create_btn": ["button:has-text('新建提货券')", "button:has-text('新建')"],
            "form_data": {"提货券名称": "测试提货券", "价格": "10", "数量": "100"},
        }
    },
    # 营销模块 - 微信客服
    {
        "route": "marketing/wx-service",
        "module": "营销模块",
        "page": "微信客服",
        "config": {}
    },
    # 营销模块 - 素材中心（文本素材）
    {
        "route": "marketing/material-text",
        "module": "营销模块",
        "page": "素材中心-文本素材",
        "config": {}
    },
    # 营销模块 - 素材中心（图片素材）
    {
        "route": "marketing/material-image",
        "module": "营销模块",
        "page": "素材中心-图片素材",
        "config": {}
    },
    # 营销模块 - 素材中心（视频素材）
    {
        "route": "marketing/material-video",
        "module": "营销模块",
        "page": "素材中心-视频素材",
        "config": {}
    },
    # 营销模块 - 优惠券管理
    {
        "route": "marketing/goods-coupon",
        "module": "营销模块",
        "page": "商品优惠券",
        "config": {}
    },
    # 营销模块 - 满减活动
    {
        "route": "marketing/full-reduction",
        "module": "营销模块",
        "page": "满减活动",
        "config": {}
    },
    # 营销模块 - 秒杀活动
    {
        "route": "marketing/seckill",
        "module": "营销模块",
        "page": "秒杀活动",
        "config": {}
    },
    # 营销模块 - 拼团活动
    {
        "route": "marketing/group-buy",
        "module": "营销模块",
        "page": "拼团活动",
        "config": {}
    },
    # 营销模块 - 抽奖活动
    {
        "route": "marketing/lottery",
        "module": "营销模块",
        "page": "抽奖活动",
        "config": {}
    },
    # 客户模块 - 会员列表
    {
        "route": "customer/list",
        "module": "客户模块",
        "page": "会员列表",
        "config": {}
    },
    # 客户模块 - 会员等级
    {
        "route": "customer/level-settings",
        "module": "客户模块",
        "page": "会员等级设置",
        "config": {}
    },
    # 客户模块 - 积分管理
    {
        "route": "customer/integral",
        "module": "客户模块",
        "page": "积分管理",
        "config": {}
    },
    # 客户模块 - 标签库
    {
        "route": "customer/labels",
        "module": "客户模块",
        "page": "标签库",
        "config": {}
    },
    # 客户模块 - 会员合并
    {
        "route": "customer/merge",
        "module": "客户模块",
        "page": "会员合并",
        "config": {}
    },
    # 商城模块 - 商城信息
    {
        "route": "mall/info",
        "module": "商城模块",
        "page": "商城信息",
        "config": {}
    },
    # 商城模块 - 页面管理
    {
        "route": "mall/pages",
        "module": "商城模块",
        "page": "页面管理",
        "config": {}
    },
    # 商城模块 - 分类管理
    {
        "route": "mall/category",
        "module": "商城模块",
        "page": "分类管理",
        "config": {}
    },
    # 商城模块 - 导航管理
    {
        "route": "mall/navigation",
        "module": "商城模块",
        "page": "导航管理",
        "config": {}
    },
    # 门店模块 - 门店列表
    {
        "route": "store/list",
        "module": "门店模块",
        "page": "门店列表",
        "config": {}
    },
    # 门店模块 - 区域管理
    {
        "route": "store/area",
        "module": "门店模块",
        "page": "区域管理",
        "config": {}
    },
    # 门店模块 - 门店装修
    {
        "route": "store/decorate",
        "module": "门店模块",
        "page": "门店装修",
        "config": {}
    },
    # 商品模块 - 商品库
    {
        "route": "goods/library",
        "module": "商品模块",
        "page": "商品库",
        "config": {}
    },
    # 商品模块 - 商品品牌
    {
        "route": "goods/brand",
        "module": "商品模块",
        "page": "品牌管理",
        "config": {}
    },
    # 商品模块 - 价格管理
    {
        "route": "goods/price",
        "module": "商品模块",
        "page": "价格管理",
        "config": {}
    },
    # 订单模块 - 商城销售单
    {
        "route": "order/mall-sales",
        "module": "订单模块",
        "page": "商城销售单",
        "config": {}
    },
    # 订单模块 - 商城售后单
    {
        "route": "order/mall-after-sales",
        "module": "订单模块",
        "page": "商城售后单",
        "config": {}
    },
    # 钱包模块 - 钱包账户
    {
        "route": "wallet/account",
        "module": "钱包模块",
        "page": "钱包账户",
        "config": {}
    },
    # 钱包模块 - 钱包设置
    {
        "route": "wallet/settings",
        "module": "钱包模块",
        "page": "钱包设置",
        "config": {}
    },
    # 资金模块 - 商城账户
    {
        "route": "finance/mall-account",
        "module": "资金模块",
        "page": "商城账户",
        "config": {}
    },
    # 设置模块 - 员工管理
    {
        "route": "setting/staff",
        "module": "设置模块",
        "page": "员工管理",
        "config": {}
    },
    # 设置模块 - 角色管理
    {
        "route": "setting/role",
        "module": "设置模块",
        "page": "角色管理",
        "config": {}
    },
    # 数据模块 - 报表中心
    {
        "route": "data/report",
        "module": "数据模块",
        "page": "报表中心",
        "config": {}
    },
    # 营运模块 - 商户设置
    {
        "route": "operation/merchant-settings",
        "module": "营运模块",
        "page": "商户设置",
        "config": {}
    },
    # 营运模块 - 业务组
    {
        "route": "operation/business-group",
        "module": "营运模块",
        "page": "业务组管理",
        "config": {}
    },
]


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={"width": 1920, "height": 1080})
        page = context.new_page()
        
        print("="*60)
        print("泓盈系统全功能测试开始")
        print("="*60)
        
        # 先测试首页
        print("\n📋 测试首页...")
        test_page_access(page, "", "概况", "首页")
        
        # 遍历测试所有模块
        for i, test_item in enumerate(TEST_PAGES):
            print(f"\n📋 [{i+1}/{len(TEST_PAGES)}] 测试 {test_item['module']} - {test_item['page']}...")
            
            config = test_item.get("config", {})
            config["route"] = test_item["route"]
            
            # 测试页面加载
            loaded = test_page_access(
                page, 
                test_item["route"], 
                test_item["module"], 
                test_item["page"]
            )
            
            if loaded:
                # 测试搜索功能
                test_search_function(page, test_item["module"], test_item["page"])
                
                # 测试表格操作
                test_table_operations(page, test_item["module"], test_item["page"])
                
                # 测试新增功能（针对有新增功能的页面）
                if config:
                    test_create_function(
                        page, 
                        test_item["module"], 
                        test_item["page"], 
                        config
                    )
        
        browser.close()
        
        # 输出测试报告
        print("\n" + "="*60)
        print("📊 测试结果汇总")
        print("="*60)
        
        passed = [r for r in RESULTS if r["status"] == "PASS"]
        failed = [r for r in RESULTS if r["status"] == "FAIL"]
        skipped = [r for r in RESULTS if r["status"] == "SKIP"]
        
        print(f"\n✅ 通过: {len(passed)}")
        print(f"❌ 失败: {len(failed)}")
        print(f"⚠️  跳过: {len(skipped)}")
        print(f"📝 总计: {len(RESULTS)}")
        
        if failed:
            print("\n❌ 失败项详情:")
            for r in failed:
                print(f"  [{r['module']}] {r['feature']}: {r['detail']}")
        
        # 保存详细结果
        with open("test-results.json", "w", encoding="utf-8") as f:
            json.dump(RESULTS, f, ensure_ascii=False, indent=2)
        
        print("\n📄 详细结果已保存至 test-results.json")
        print("🖼️ 截图已保存至 test-screenshots/")


if __name__ == "__main__":
    main()
