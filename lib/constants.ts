// The Way (一道) - 常量定义

import { 
  Category, 
  Difficulty, 
  FilterOptions,
  TimeRange,
  PriceRange,
  KeyboardShortcut,
  ThemeSettings
} from './types';

// 路由配置
export const ROUTES = {
  HOME: '/',
  CREATE: '/create',
  FLOW: '/flow',
  MARKET: '/market',
  PROFILE: '/profile',
  SETTINGS: '/settings',
  API: {
    FLOWS: '/api/flows',
    MARKET: '/api/market',
    EXECUTION: '/api/execution',
    AUTH: '/api/auth'
  }
} as const;

// 应用信息
export const APP_INFO = {
  name: 'The Way',
  chineseName: '一道',
  description: '极简步骤引擎 + 流程知识市场',
  version: '1.0.0',
  author: 'The Way Team',
  copyright: '© 2024 The Way. All rights reserved.'
} as const;

// 环境变量
export const ENV = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  DATABASE_URL: process.env.DATABASE_URL || '',
  NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET || '',
  NEXTAUTH_URL: process.env.NEXTAUTH_URL || 'http://localhost:3000',
  STRIPE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '',
  STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY || '',
  OPENAI_API_KEY: process.env.OPENAI_API_KEY || ''
} as const;

// 分类配置
export const CATEGORIES: Category[] = [
  'development',
  'design', 
  'learning',
  'life',
  'business',
  'health',
  'other'
];

export const CATEGORY_CONFIG = {
  development: {
    name: '开发',
    icon: '💻',
    description: '软件开发、编程、技术实现',
    color: 'bg-blue-100 text-blue-800'
  },
  design: {
    name: '设计',
    icon: '🎨',
    description: 'UI/UX设计、视觉设计、创意设计',
    color: 'bg-purple-100 text-purple-800'
  },
  learning: {
    name: '学习',
    icon: '📚',
    description: '知识学习、技能培养、教育训练',
    color: 'bg-green-100 text-green-800'
  },
  life: {
    name: '生活',
    icon: '🏠',
    description: '日常生活、家居、个人管理',
    color: 'bg-yellow-100 text-yellow-800'
  },
  business: {
    name: '商业',
    icon: '💼',
    description: '商业运营、项目管理、创业',
    color: 'bg-indigo-100 text-indigo-800'
  },
  health: {
    name: '健康',
    icon: '🏥',
    description: '健康管理、运动健身、医疗',
    color: 'bg-red-100 text-red-800'
  },
  other: {
    name: '其他',
    icon: '📦',
    description: '其他类型的流程',
    color: 'bg-gray-100 text-gray-800'
  }
} as const;

// 难度配置
export const DIFFICULTIES: Difficulty[] = [
  'beginner',
  'intermediate', 
  'advanced',
  'expert'
];

export const DIFFICULTY_CONFIG = {
  beginner: {
    name: '入门',
    description: '适合初学者，步骤简单明了',
    color: 'bg-green-100 text-green-800',
    icon: '⭐'
  },
  intermediate: {
    name: '中级',
    description: '需要一定基础知识和经验',
    color: 'bg-blue-100 text-blue-800',
    icon: '⭐⭐'
  },
  advanced: {
    name: '高级',
    description: '需要丰富的经验和专业技能',
    color: 'bg-orange-100 text-orange-800',
    icon: '⭐⭐⭐'
  },
  expert: {
    name: '专家',
    description: '专家级难度，需要深度专业知识',
    color: 'bg-red-100 text-red-800',
    icon: '⭐⭐⭐⭐'
  }
} as const;

// 时间范围配置
export const TIME_RANGES: { label: string; value: TimeRange }[] = [
  { label: '30分钟以内', value: { max: 30 } },
  { label: '30分钟-2小时', value: { min: 30, max: 120 } },
  { label: '2-8小时', value: { min: 120, max: 480 } },
  { label: '8小时以上', value: { min: 480 } }
];

// 价格范围配置
export const PRICE_RANGES: { label: string; value: PriceRange }[] = [
  { label: '免费', value: { max: 0 } },
  { label: '¥1-¥50', value: { min: 1, max: 50 } },
  { label: '¥51-¥200', value: { min: 51, max: 200 } },
  { label: '¥200以上', value: { min: 200 } }
];

// 默认过滤选项
export const DEFAULT_FILTERS: FilterOptions = {
  category: undefined,
  difficulty: undefined,
  estimatedTime: undefined,
  rating: undefined,
  price: undefined,
  tags: undefined,
  isFree: undefined
};

// 分页配置
export const PAGINATION = {
  defaultPageSize: 20,
  pageSizeOptions: [10, 20, 50, 100],
  maxPageSize: 100
} as const;

// 文件上传配置
export const FILE_UPLOAD = {
  maxSize: 10 * 1024 * 1024, // 10MB
  allowedImageTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  allowedVideoTypes: ['video/mp4', 'video/webm', 'video/ogg'],
  allowedCodeTypes: ['text/plain', 'text/javascript', 'text/typescript', 'text/html', 'text/css']
} as const;

// 缓存配置
export const CACHE = {
  flowList: 5 * 60 * 1000, // 5分钟
  flowDetail: 10 * 60 * 1000, // 10分钟
  marketList: 2 * 60 * 1000, // 2分钟
  userProfile: 30 * 60 * 1000, // 30分钟
  execution: 60 * 1000 // 1分钟
} as const;

// 键盘快捷键配置
export const KEYBOARD_SHORTCUTS: KeyboardShortcut[] = [
  // 全局快捷键
  {
    key: 'k',
    modifiers: ['ctrl'],
    description: '快速搜索',
    handler: () => {}, // 将在组件中实现
    scope: 'global'
  },
  {
    key: 'n',
    modifiers: ['ctrl'],
    description: '新建流程',
    handler: () => {},
    scope: 'global'
  },
  {
    key: 's',
    modifiers: ['ctrl'],
    description: '保存草稿',
    handler: () => {},
    scope: 'global'
  },
  {
    key: '/',
    modifiers: ['ctrl'],
    description: '显示快捷键帮助',
    handler: () => {},
    scope: 'global'
  },
  
  // 流程相关快捷键
  {
    key: 'Enter',
    description: '下一项',
    handler: () => {},
    scope: 'flow'
  },
  {
    key: 'Tab',
    description: '下一个输入框',
    handler: () => {},
    scope: 'flow'
  },
  {
    key: 'Tab',
    modifiers: ['shift'],
    description: '上一个输入框',
    handler: () => {},
    scope: 'flow'
  },
  {
    key: 'Escape',
    description: '取消当前操作',
    handler: () => {},
    scope: 'flow'
  },
  
  // 执行相关快捷键
  {
    key: ' ',
    description: '标记当前步骤完成',
    handler: () => {},
    scope: 'execution'
  },
  {
    key: 'j',
    description: '上一个步骤',
    handler: () => {},
    scope: 'execution'
  },
  {
    key: 'k',
    description: '下一个步骤',
    handler: () => {},
    scope: 'execution'
  },
  {
    key: 'l',
    description: '切换清单/沉浸视图',
    handler: () => {},
    scope: 'execution'
  },
  {
    key: 'm',
    description: '添加备注',
    handler: () => {},
    scope: 'execution'
  }
];

// 默认主题设置
export const DEFAULT_THEME: ThemeSettings = {
  mode: 'light',
  fontSize: 'medium',
  contrast: 'normal',
  reducedMotion: false
} as const;

// 智能建议类型
export const SMART_SUGGESTION_TYPES = {
  tip: {
    name: '提示',
    icon: '💡',
    color: 'bg-blue-50 text-blue-700 border-blue-200'
  },
  warning: {
    name: '警告',
    icon: '⚠️',
    color: 'bg-yellow-50 text-yellow-700 border-yellow-200'
  },
  resource: {
    name: '资源',
    icon: '🔗',
    color: 'bg-green-50 text-green-700 border-green-200'
  },
  optimization: {
    name: '优化',
    icon: '⚡',
    color: 'bg-purple-50 text-purple-700 border-purple-200'
  }
} as const;

// 错误消息
export const ERROR_MESSAGES = {
  NETWORK_ERROR: '网络连接错误，请检查网络后重试',
  SERVER_ERROR: '服务器错误，请稍后重试',
  UNAUTHORIZED: '请先登录',
  FORBIDDEN: '没有权限执行此操作',
  NOT_FOUND: '请求的资源不存在',
  VALIDATION_ERROR: '输入数据格式错误',
  RATE_LIMIT: '请求过于频繁，请稍后重试',
  UNKNOWN_ERROR: '未知错误，请稍后重试'
} as const;

// 成功消息
export const SUCCESS_MESSAGES = {
  FLOW_CREATED: '流程创建成功',
  FLOW_UPDATED: '流程更新成功',
  FLOW_PUBLISHED: '流程发布成功',
  FLOW_DELETED: '流程删除成功',
  EXECUTION_STARTED: '开始执行流程',
  EXECUTION_COMPLETED: '流程执行完成',
  DRAFT_SAVED: '草稿已保存',
  SETTINGS_UPDATED: '设置已更新',
  PASSWORD_CHANGED: '密码修改成功',
  EMAIL_VERIFIED: '邮箱验证成功'
} as const;

// 占位符文本
export const PLACEHOLDER_TEXTS = {
  FLOW_TITLE: '输入流程标题...',
  FLOW_DESCRIPTION: '简单描述这个流程的用途和目标...',
  STEP_TITLE: '输入步骤标题...',
  STEP_DESCRIPTION: '详细描述这个步骤的具体操作...',
  SEARCH_PLACEHOLDER: '搜索流程、标签或作者...',
  NOTE_PLACEHOLDER: '添加备注或心得体会...',
  TAG_PLACEHOLDER: '输入标签后按回车...'
} as const;

// 空状态消息
export const EMPTY_MESSAGES = {
  NO_FLOWS: '还没有创建任何流程',
  NO_PUBLISHED_FLOWS: '还没有发布任何流程',
  NO_EXECUTIONS: '还没有执行记录',
  NO_MARKET_FLOWS: '没有找到匹配的流程',
  NO_FAVORITES: '还没有收藏任何流程',
  NO_SEARCH_RESULTS: '没有找到相关结果',
  NO_NOTIFICATIONS: '暂无新通知'
} as const;

// 加载状态消息
export const LOADING_MESSAGES = {
  CREATING_FLOW: '正在创建流程...',
  UPDATING_FLOW: '正在更新流程...',
  PUBLISHING_FLOW: '正在发布流程...',
  DELETING_FLOW: '正在删除流程...',
  STARTING_EXECUTION: '正在开始执行...',
  SAVING_DRAFT: '正在保存草稿...',
  UPLOADING_FILE: '正在上传文件...',
  SEARCHING: '正在搜索...',
  LOADING_DATA: '正在加载数据...'
} as const;