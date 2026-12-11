// 系统完整菜单配置（泓盈会员管理系统）- 线上恢复版
export interface MenuItem {
  title: string
  path: string
  icon?: string
  groupKey?: string
  children?: MenuItem[]
}

export const menuConfig: MenuItem[] = [
  {
    title: "项目背景",
    path: "/project-background",
    icon: "Document",
  },
  {
    title: "概况",
    path: "/welcome",
    icon: "Odometer",
  },
  {
    title: "小程序装修",
    path: "/mall",
    icon: "Iphone",
    children: [
    {
      title: "小程序装修",
      path: "group-mall-decoration",
      icon: "Iphone",
      groupKey: "group-小程序装修",
      children: [
      {
        title: "小程序信息",
        path: "/mall/info",
        icon: "InfoFilled",
      },
      {
        title: "小程序页面",
        path: "/mall/pages",
        icon: "Monitor",
      },
      {
        title: "小程序导航",
        path: "/mall/navigation",
        icon: "Guide",
      },
      {
        title: "小程序色系",
        path: "/mall/color",
        icon: "Brush",
      }
    ],
    },
    {
      title: "小程序规则",
      path: "group-mall-rule",
      icon: "SetUp",
      groupKey: "group-小程序规则",
      children: [
      {
        title: "搜索规则",
        path: "/mall/search-rule",
        icon: "Search",
      },
      {
        title: "小程序分享逻辑",
        path: "/mall/share-logic",
        icon: "Share",
      }
    ],
    },
    {
      title: "广告管理",
      path: "group-mall-ad",
      icon: "Promotion",
      groupKey: "group-广告管理",
      children: [
      {
        title: "弹窗广告",
        path: "/mall/popup-ad",
        icon: "Postcard",
      }
    ],
    },
    {
      title: "门店导览",
      path: "group-mall-store-guide",
      icon: "MapLocation",
      groupKey: "group-门店导览",
      children: [
      {
        title: "门店导览管理",
        path: "/mall/store-guide",
        icon: "Location",
      }
    ],
    },
    {
      title: "消息与服务",
      path: "group-mall-message",
      icon: "Bell",
      groupKey: "group-消息与服务",
      children: [
      {
        title: "消息通知",
        path: "/mall/message",
        icon: "Notification",
      }
    ],
    }
  ],
  },
  {
    title: "会员",
    path: "/customer",
    icon: "User",
    children: [
    {
      title: "会员运营",
      path: "group-customer-operation",
      icon: "Operation",
      groupKey: "group-会员运营",
      children: [
      {
        title: "会员群发",
        path: "/customer/send",
        icon: "ChatDotRound",
      },
      {
        title: "自动化任务",
        path: "/marketing/automation",
        icon: "Timer",
      },
      {
        title: "短信管理",
        path: "/marketing/sms",
        icon: "ChatLineRound",
      },
      {
        title: "短信发送记录",
        path: "/marketing/sms-record",
        icon: "Tickets",
      },
      {
        title: "计费统计",
        path: "/marketing/sms-billing",
        icon: "Money",
      },
      {
        title: "会员短信",
        path: "/marketing/customer-sms",
        icon: "ChatLineSquare",
      },
      {
        title: "短信签名",
        path: "/marketing/sms-signature",
        icon: "EditPen",
      }
    ],
    },
    {
      title: "会员管理",
      path: "group-customer-manage",
      icon: "UserFilled",
      groupKey: "group-会员管理",
      children: [
      {
        title: "会员列表",
        path: "/customer/list",
        icon: "User",
      },
      {
        title: "标签管理",
        path: "/customer/tag-manage",
        icon: "PriceTag",
      },
      // 标签可视化 —— 暂时隐藏（演示版数据为前端硬编码，无真实后端支撑）
      // {
      //   title: "标签可视化",
      //   path: "/customer/visualization",
      //   icon: "PieChart",
      // },
      {
        title: "黑名单",
        path: "/customer/black-list",
        icon: "Warning",
      },
      {
        title: "会员合并",
        path: "/customer/merge",
        icon: "Merge",
      }
    ],
    },
    {
      title: "会员卡管理",
      path: "group-member-manage",
      icon: "CreditCard",
      groupKey: "group-会员卡管理",
      children: [
      {
        title: "会员卡设置",
        path: "/customer/vipcard-settings",
        icon: "Setting",
      },
      {
        title: "权益管理",
        path: "/customer/benefits",
        icon: "Medal",
      },
      {
        title: "会员定义",
        path: "/customer/definition",
        icon: "DocumentChecked",
      },
      {
        title: "等级调整",
        path: "/customer/level-settings",
        icon: "TrendCharts",
      },
      {
        title: "资料修改",
        path: "/customer/profile-settings",
        icon: "Edit",
      },
      {
        title: "会员注销",
        path: "/customer/cancellation",
        icon: "SwitchButton",
      }
    ],
    },
    {
      title: "积分管理",
      path: "group-integral-activity",
      icon: "Coin",
      groupKey: "group-积分管理",
      children: [
      {
        title: "积分总览",
        path: "/customer/points-overview",
        icon: "DataAnalysis",
      },
      {
        title: "积分调整",
        path: "/customer/integral-settings",
        icon: "EditPen",
      },
      {
        title: "积分列表",
        path: "/customer/integral-list",
        icon: "List",
      },
      {
        title: "积分分笔明细",
        path: "/customer/integral-batch-detail",
        icon: "Tickets",
      },
      {
        title: "积分有效期规则",
        path: "/customer/integral-validity-rules",
        icon: "Clock",
      },
      {
        title: "积分到期查询",
        path: "/customer/integral-expire-query",
        icon: "Clock",
      },
      {
        title: "积分兑换列表",
        path: "/customer/integral-exchange-list",
        icon: "RefreshLeft",
      },
      {
        title: "消耗积分列表",
        path: "/customer/points-consume",
        icon: "RefreshRight",
      },
      {
        title: "满额积分",
        path: "/customer/full-integral",
        icon: "Promotion",
      },
      {
        title: "多倍积分",
        path: "/customer/multiple-integral",
        icon: "Tickets",
      },
      {
        title: "完善资料有礼",
        path: "/customer/info-gift",
        icon: "Present",
      },
      {
        title: "事件设置",
        path: "/customer/event-setting",
        icon: "Calendar",
      }
    ],
    },
    {
      title: "成长值管理",
      path: "group-growth-value",
      icon: "TrendCharts",
      groupKey: "group-成长值管理",
      children: [
      {
        title: "成长值规则配置",
        path: "/growth-value/rules",
        icon: "Setting",
      },
      {
        title: "成长值调整",
        path: "/growth-value/adjust",
        icon: "EditPen",
      },
      {
        title: "成长值有效期",
        path: "/growth-value/validity",
        icon: "Clock",
      }
    ],
    }
  ],
  },
  {
    title: "订单",
    path: "/order",
    icon: "List",
    children: [
    {
      title: "订单管理",
      path: "group-order-manage",
      icon: "Document",
      groupKey: "group-订单管理",
      children: [
      {
        title: "优惠券销售订单",
        path: "/order/coupon-sales",
        icon: "Ticket",
      },
      {
        title: "优惠券售后订单",
        path: "/order/coupon-after-sales",
        icon: "RefreshLeft",
      },
      {
        title: "优惠券包销售订单",
        path: "/order/coupon-package-sales",
        icon: "Tickets",
      },
      {
        title: "优惠券包售后订单",
        path: "/order/coupon-package-after-sales",
        icon: "RefreshRight",
      }
    ],
    },
    {
      title: "订单设置",
      path: "group-order-settings",
      icon: "Setting",
      groupKey: "group-订单设置",
      children: [
      {
        title: "优惠券订单设置",
        path: "/order/coupon-settings",
        icon: "Ticket",
      },
      {
        title: "发票管理",
        path: "/order/invoice",
        icon: "Tickets",
      }
    ],
    },
    {
      title: "投诉管理",
      path: "group-complaint",
      icon: "ChatDotRound",
      groupKey: "group-投诉管理",
      children: [
      {
        title: "投诉管理",
        path: "/order/complaint-manage",
        icon: "ChatDotRound",
      }
    ],
    },
  ],
  },
  {
    title: "拍小票积分",
    path: "/receipt",
    icon: "Camera",
    children: [
    {
      title: "拍小票积分功能开通",
      path: "/marketing/receipt-point-intro",
      icon: "Camera",
    },
    {
      title: "AI小票范围",
      path: "/marketing/ai-receipt-scope",
      icon: "Aim",
    },
    {
      title: "AI小票规则",
      path: "/marketing/ai-receipt-rule",
      icon: "Setting",
    },
    {
      title: "AI小票干预",
      path: "/marketing/ai-receipt-intervene",
      icon: "Operation",
    },
    {
      title: "小票审核设置",
      path: "/marketing/receipt-audit-settings",
      icon: "CircleCheck",
    },
    {
      title: "拍小票积分",
      path: "/marketing/receipt-point",
      icon: "Camera",
    }
  ],
  },
  {
    title: "快速积分",
    path: "/quick-point",
    icon: "Zap",
    children: [
    {
      title: "微信快速积分",
      path: "/marketing/wx-quick-point",
      icon: "ChatLineSquare",
    },
    {
      title: "支付宝快速积分",
      path: "/marketing/alipay-quick-point",
      icon: "Wallet",
    },
    {
      title: "支付宝卡模板",
      path: "/marketing/alipay-card-template",
      icon: "CreditCard",
    },
    {
      title: "快速积分推广",
      path: "/marketing/quick-point-promotion",
      icon: "Promotion",
    },
    {
      title: "快速积分交易",
      path: "/marketing/quick-point-trade",
      icon: "Coin",
    },
    {
      title: "微信授权列表",
      path: "/marketing/wx-auth",
      icon: "User",
    },
    {
      title: "支付宝授权列表",
      path: "/marketing/alipay-auth",
      icon: "User",
    }
  ],
  },
  {
    title: "积分商城",
    path: "/point-mall",
    icon: "Present",
    children: [
    {
      title: "积分商城装修",
      path: "/point-mall/decoration",
      icon: "Brush",
    },
    {
      title: "积分商品管理",
      path: "/point-mall/goods",
      icon: "Goods",
    },
    {
      title: "积分订单管理",
      path: "/point-mall/order",
      icon: "List",
    },
    {
      title: "积分商城设置",
      path: "/point-mall/settings",
      icon: "Setting",
    }
  ],
  },
  {
    title: "运营",
    path: "group-operation",
    icon: "Promotion",
    groupKey: "group-运营",
    children: [
    {
      title: "应用中心",
      path: "group-app-center",
      icon: "Grid",
      groupKey: "group-应用中心",
      children: [
      {
        title: "营销玩法",
        path: "group-marketing-app",
        icon: "MagicStick",
        groupKey: "group-营销玩法",
        children: [
        {
          title: "活动数据中心",
          path: "/marketing/activity-data-center",
          icon: "DataAnalysis",
        },
        {
          title: "积分大转盘",
          path: "/marketing/lucky-wheel",
          icon: "Trophy",
        },
        {
          title: "优惠券报表",
          path: "/marketing/coupon-report",
          icon: "TrendCharts",
        },
        {
          title: "优惠券类",
          path: "/marketing/app-center/coupon",
          icon: "Ticket",
        },
        {
          title: "互动活动类",
          path: "/marketing/app-center/interactive",
          icon: "Present",
        },
        {
          title: "拉新推广类",
          path: "/marketing/app-center/referral",
          icon: "Share",
        }
      ],
      },
      {
        title: "审核管理",
        path: "group-audit",
        icon: "CircleCheck",
        groupKey: "group-审核管理",
        children: [
        {
          title: "审核中心",
          path: "/audit/center",
          icon: "Tickets",
        }
      ],
      },
      {
        title: "营销配套工具",
        path: "/marketing/app-center/tool",
        icon: "Tools",
      },
      {
        title: "二维码管理",
        path: "/marketing/qrcode-manage",
        icon: "QrCode",
      },
      {
        title: "券核销",
        path: "/marketing/coupon-verify",
        icon: "Tickets",
      },
      {
        title: "领券记录",
        path: "/marketing/qrcode-receives",
        icon: "DocumentChecked",
      },
      {
        title: "会员专属码",
        path: "/marketing/qrcode-member-code",
        icon: "User",
      }
    ],
    },
    {
      title: "古玩城摊位",
      path: "group-booth",
      icon: "Shop",
      groupKey: "group-古玩城摊位",
      children: [
      {
        title: "摊主管理",
        path: "/booth/tenant",
        icon: "User",
      },
      {
        title: "档期与摊位",
        path: "/booth/session",
        icon: "Calendar",
      },
      {
        title: "租用订单",
        path: "/booth/order",
        icon: "List",
      },
      {
        title: "摊位报表",
        path: "/booth/report",
        icon: "DataAnalysis",
      }
    ],
    },
    {
      title: "预警设置",
      path: "group-marketing-warning",
      icon: "Warning",
      groupKey: "group-预警设置",
      children: [
      {
        title: "预警设置",
        path: "/marketing/warning-settings",
        icon: "Warning",
      },
      {
        title: "预警记录",
        path: "/marketing/warning-record",
        icon: "Warning",
      }
    ],
    }
  ],
  },
  {
    title: "积分结算",
    path: "/settlement",
    icon: "Wallet",
    children: [
    {
      title: "实体配置",
      path: "group-entity-config",
      icon: "OfficeBuilding",
      groupKey: "group-实体配置",
      children: [
      {
        title: "结算实体",
        path: "/settlement/entities",
        icon: "OfficeBuilding",
      },
      {
        title: "实体开关",
        path: "/settlement/entity-switches",
        icon: "Switch",
      },
      {
        title: "积分规则配置",
        path: "/settlement/points-config",
        icon: "Setting",
      },
      {
        title: "结算用户",
        path: "/settlement/entity-users",
        icon: "User",
      },
      {
        title: "实体审核日志",
        path: "/settlement/entity-audit-logs",
        icon: "Tickets",
      }
    ],
    },
    {
      title: "积分结算",
      path: "group-points-settle",
      icon: "Coin",
      groupKey: "group-积分结算",
      children: [
      {
        title: "发放批次",
        path: "/settlement/points-batches",
        icon: "Tickets",
      },
      {
        title: "消费明细",
        path: "/settlement/points-consume",
        icon: "RefreshLeft",
      },
      {
        title: "过期明细",
        path: "/settlement/points-expire",
        icon: "Clock",
      },
      {
        title: "积分账单",
        path: "/settlement/points-bills",
        icon: "Document",
      },
      {
        title: "积分报表",
        path: "/settlement/points-report",
        icon: "DataAnalysis",
      },
      {
        title: "手工调整",
        path: "/settlement/points-adjust",
        icon: "EditPen",
      },
      {
        title: "全量审核日志",
        path: "/settlement/all-audit-logs",
        icon: "Tickets",
      }
    ],
    },
    {
      title: "现金结算",
      path: "group-cash-settle",
      icon: "Money",
      groupKey: "group-现金结算",
      children: [
      {
        title: "现金账户",
        path: "/settlement/cash-accounts",
        icon: "Wallet",
      },
      {
        title: "现金流水",
        path: "/settlement/cash-flows",
        icon: "List",
      },
      {
        title: "清算分类账",
        path: "/settlement/cash-ledger",
        icon: "Notebook",
      },
      {
        title: "线上自动结算",
        path: "/settlement/online-settle",
        icon: "Connection",
      },
      {
        title: "线下汇款登记",
        path: "/settlement/offline-remit",
        icon: "Postcard",
      },
      {
        title: "退款冲销",
        path: "/settlement/refund-reverse",
        icon: "RefreshRight",
      }
    ],
    },
    {
      title: "储值与发票",
      path: "group-stored-value",
      icon: "CreditCard",
      groupKey: "group-储值与发票",
      children: [
      {
        title: "储值管理",
        path: "/settlement/stored-value",
        icon: "CreditCard",
      },
      {
        title: "储值卡",
        path: "/settlement/vouchers",
        icon: "Ticket",
      },
      {
        title: "发票管理",
        path: "/settlement/invoices",
        icon: "Document",
      },
      {
        title: "现金报表",
        path: "/settlement/cash-report",
        icon: "DataAnalysis",
      }
    ],
    }
  ],
  },
  {
    title: "数据",
    path: "/data",
    icon: "DataAnalysis",
    children: [
    {
      title: "会员概况",
      path: "/data/customer-overview",
      icon: "User",
    },
    {
      title: "会员画像",
      path: "/data/customer-portrait",
      icon: "Avatar",
    },
    {
      title: "会员偏好",
      path: "/data/customer-preference",
      icon: "Star",
    },
    {
      title: "会员行为分析",
      path: "/data/member-behavior",
      icon: "TrendCharts",
    },
    {
      title: "券行为分析",
      path: "/data/coupon-behavior",
      icon: "Ticket",
    },
    {
      title: "互动活动分析",
      path: "/data/activity-analysis",
      icon: "Present",
    },
    {
      title: "店铺经营报表",
      path: "/data/store-report",
      icon: "Shop",
    }
  ],
  },
  {
    title: "组织架构",
    path: "/org",
    icon: "OfficeBuilding",
    children: [
    {
      title: "组织架构",
      path: "/org/tree",
      icon: "OfficeBuilding",
    },
    {
      title: "商户管理",
      path: "/store/merchant",
      icon: "UserFilled",
    },
    {
      title: "业态分类管理",
      path: "/store/business-category",
      icon: "Grid",
    },
    {
      title: "楼栋楼层铺位",
      path: "group-building-unit",
      icon: "HomeFilled",
      groupKey: "group-楼栋楼层铺位",
      children: [
      {
        title: "楼栋楼层铺位管理",
        path: "/store/building-unit",
        icon: "HomeFilled",
      },
      {
        title: "楼层铺位视图",
        path: "/store/floor-view",
        icon: "View",
      }
    ],
    }
  ],
  },
  {
    title: "停车管理",
    path: "/parking",
    icon: "Van",
    children: [
    {
      title: "停车功能整体介绍",
      path: "/marketing/parking-intro",
      icon: "Van",
    },
    {
      title: "停车场管理",
      path: "/marketing/parking",
      icon: "Van",
    },
    {
      title: "停车设置",
      path: "/marketing/parking-settings",
      icon: "Setting",
    },
    {
      title: "停车订单",
      path: "/marketing/parking-order",
      icon: "List",
    },
    {
      title: "车牌绑定记录",
      path: "/marketing/parking-plate",
      icon: "Car",
    },
    {
      title: "停车优惠",
      path: "/marketing/parking-discount",
      icon: "Discount",
    },
    {
      title: "停车推广码",
      path: "/marketing/parking-promo",
      icon: "QrCode",
    },
    {
      title: "停车券",
      path: "/marketing/parking-coupon",
        icon: "Ticket",
    }
  ],
  },
  {
    title: "设置",
    path: "/setting",
    icon: "Setting",
    children: [
    {
      title: "基础配置",
      path: "group-basic-config",
      icon: "Setting",
      groupKey: "group-基础配置",
      children: [
      {
        title: "微信快速积分商户号",
        path: "/setting/wx-merchant",
        icon: "ChatLineSquare",
      },
      {
        title: "门店快速积分",
        path: "/setting/store-quick-point",
        icon: "Coin",
      },
      {
        title: "隐私及售后",
        path: "/setting/privacy",
        icon: "Lock",
      }
    ],
    },
    {
      title: "账号管理",
      path: "group-account-manage",
      icon: "User",
      groupKey: "group-账号管理",
      children: [
      {
        title: "员工管理",
        path: "/setting/staff",
        icon: "Avatar",
      },
      {
        title: "角色管理",
        path: "/setting/role",
        icon: "User",
      }
    ],
    }
  ],
  },
  {
    title: "商户助手",
    path: "/merchant",
    icon: "Goods",
    children: [
    {
      title: "门店经营",
      path: "group-merchant-store",
      icon: "Shop",
      groupKey: "group-门店经营",
      children: [
      {
        title: "餐饮美食管理",
        path: "/merchant/food-manage",
        icon: "Bowl",
      }
    ],
    }
  ],
  }
];
