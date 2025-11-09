// The Way (一道) - TypeScript 类型定义

// 用户类型
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

// 流程类型
export interface Flow {
  id: string;
  title: string;
  description?: string;
  author: User;
  authorId: string;
  steps: Step[];
  tags: string[];
  category: Category;
  difficulty: Difficulty;
  estimatedTime: number; // 分钟
  isPublic: boolean;
  isPublished: boolean;
  price?: number;
  currency?: string;
  rating?: number;
  ratingCount: number;
  usageCount: number;
  createdAt: Date;
  updatedAt: Date;
  version: number;
}

// 步骤类型
export interface Step {
  id: string;
  flowId: string;
  stepNumber: number;
  title: string;
  description: string;
  media: MediaItem[];
  subSteps: SubStep[];
  prerequisites: string[];
  tips?: string[];
  commonMistakes?: string[];
  estimatedTime?: number;
}

// 子步骤类型
export interface SubStep {
  id: string;
  stepId: string;
  order: number;
  content: string;
  completed: boolean;
}

// 媒体项类型
export interface MediaItem {
  id: string;
  type: MediaType;
  url: string;
  title?: string;
  description?: string;
  language?: string; // 代码语言
  size?: number;
  duration?: number; // 视频时长
}

// 媒体类型
export type MediaType = 'image' | 'video' | 'code' | 'link' | 'file';

// 流程分类
export type Category = 
  | 'development' 
  | 'design' 
  | 'learning' 
  | 'life' 
  | 'business'
  | 'health'
  | 'other';

// 难度等级
export type Difficulty = 'beginner' | 'intermediate' | 'advanced' | 'expert';

// 执行状态
export type ExecutionStatus = 'pending' | 'in_progress' | 'completed' | 'paused' | 'cancelled';

// 步骤状态
export type StepStatus = 'pending' | 'completed' | 'skipped';

// 流程执行记录
export interface FlowExecution {
  id: string;
  flowId: string;
  userId: string;
  status: ExecutionStatus;
  currentStep: number;
  stepStatuses: Record<string, StepStatus>;
  notes: Record<string, string>;
  startedAt: Date;
  completedAt?: Date;
  pausedAt?: Date;
  totalTime: number; // 秒
  stepTimes: Record<string, number>; // 每个步骤的用时
}

// 评分类型
export interface Rating {
  id: string;
  flowId: string;
  userId: string;
  rating: number; // 1-5
  comment?: string;
  createdAt: Date;
}

// 市场流程类型（包含额外信息）
export interface MarketFlow extends Flow {
  isPurchased: boolean;
  isFavorite: boolean;
  userRating?: number;
}

// 搜索过滤选项
export interface FilterOptions {
  category?: Category;
  difficulty?: Difficulty;
  estimatedTime?: TimeRange;
  rating?: number;
  price?: PriceRange;
  tags?: string[];
  isFree?: boolean;
}

// 时间范围
export interface TimeRange {
  min?: number; // 分钟
  max?: number; // 分钟
}

// 价格范围
export interface PriceRange {
  min?: number;
  max?: number;
}

// API 响应类型
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// 分页响应
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// 创建流程表单数据
export interface CreateFlowData {
  title: string;
  description?: string;
  category: Category;
  difficulty: Difficulty;
  estimatedTime: number;
  tags: string[];
  steps: CreateStepData[];
  isPublic: boolean;
  price?: number;
}

// 创建步骤数据
export interface CreateStepData {
  title: string;
  description: string;
  media?: MediaItem[];
  subSteps?: SubStep[];
  prerequisites?: string[];
  tips?: string[];
  commonMistakes?: string[];
  estimatedTime?: number;
}

// 流程草稿
export interface FlowDraft {
  id: string;
  userId: string;
  data: Partial<CreateFlowData>;
  lastSaved: Date;
  isAutoSave: boolean;
}

// 通知消息
export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  duration?: number;
  action?: ToastAction;
}

// 通知操作
export interface ToastAction {
  label: string;
  onClick: () => void;
}

// 模态框
export interface Modal {
  id: string;
  type: 'confirm' | 'prompt' | 'custom';
  title: string;
  content?: React.ReactNode;
  onConfirm?: () => void;
  onCancel?: () => void;
}

// 键盘快捷键
export interface KeyboardShortcut {
  key: string;
  modifiers?: ('ctrl' | 'alt' | 'shift' | 'meta')[];
  description: string;
  handler: () => void;
  scope?: string; // 作用域，如 'global', 'flow', 'market'
}

// 智能建议
export interface SmartSuggestion {
  type: 'tip' | 'warning' | 'resource' | 'optimization';
  title: string;
  content: string;
  source?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

// 搜索建议
export interface SearchSuggestion {
  type: 'flow' | 'tag' | 'user' | 'category';
  text: string;
  highlight?: string;
  data?: any;
}

// 统计数据
export interface Statistics {
  totalFlows: number;
  publishedFlows: number;
  totalExecutions: number;
  averageRating: number;
  mostPopularCategory: Category;
  recentActivity: Activity[];
}

// 活动记录
export interface Activity {
  id: string;
  type: 'flow_created' | 'flow_published' | 'flow_executed' | 'flow_completed' | 'rating_given';
  userId: string;
  flowId?: string;
  timestamp: Date;
  metadata?: any;
}

// 主题设置
export interface ThemeSettings {
  mode: 'light' | 'dark' | 'auto';
  fontSize: 'small' | 'medium' | 'large';
  contrast: 'normal' | 'high';
  reducedMotion: boolean;
}