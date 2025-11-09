// The Way (一道) - 执行流程页面

import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ProgressTracker } from '@/components/flow/ProgressTracker';
import { StepCard } from '@/components/flow/StepCard';
import { Modal } from '@/components/ui/Modal';
import { Loading } from '@/components/ui/Loading';
import { StepStatus, FlowExecution, Step } from '@/lib/types';
import { 
  formatTime, 
  calculateProgress
} from '@/lib/utils';
import { 
  ROUTES,
  CATEGORY_CONFIG,
  DIFFICULTY_CONFIG
} from '@/lib/constants';
import {
  Play,
  Pause,
  Eye,
  List,
  Check,
  SkipForward,
  MessageSquare,
  Clock,
  ArrowLeft,
  Settings
} from 'lucide-react';

// 视图模式
type ViewMode = 'list' | 'immersive';

export default function FlowExecutionPage() {
  const params = useParams();
  const router = useRouter();
  const flowId = params.id as string;
  
  // 状态管理
  const [flow, setFlow] = useState<any>(null);
  const [execution, setExecution] = useState<FlowExecution | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [isLoading, setIsLoading] = useState(true);
  const [isExecuting, setIsExecuting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [expandedSteps, setExpandedSteps] = useState<Set<number>>(new Set());
  const [showSettings, setShowSettings] = useState(false);
  
  // 执行时间计时
  const [startTime, setStartTime] = useState<number>(Date.now());
  const [pausedTime, setPausedTime] = useState<number>(0);
  const [executionTime, setExecutionTime] = useState<number>(0);
  
  // 加载流程数据
  useEffect(() => {
    loadFlowData();
  }, [flowId]);
  
  // 计时器
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isExecuting && !isPaused) {
      interval = setInterval(() => {
        const now = Date.now();
        const elapsed = Math.floor((now - startTime - pausedTime) / 1000);
        setExecutionTime(elapsed);
      }, 1000);
    }
    
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isExecuting, isPaused, startTime, pausedTime]);
  
  // 加载流程数据
  const loadFlowData = async () => {
    try {
      setIsLoading(true);
      
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 模拟数据
      const mockFlow = {
        id: flowId,
        title: '使用AI开发Web应用',
        description: '从零开始使用AI工具开发一个现代化的Web应用程序',
        category: 'development',
        difficulty: 'intermediate',
        estimatedTime: 180,
        author: {
          id: 'user-1',
          name: '测试用户',
          email: 'test@example.com',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=test'
        },
        steps: [
          {
            id: 'step-1',
            stepNumber: 1,
            title: '项目规划和需求分析',
            description: '明确项目目标，分析用户需求，制定开发计划。使用AI工具进行需求分析和项目规划。',
            estimatedTime: 30,
            prerequisites: ['基本的Web开发知识'],
            tips: ['使用ChatGPT进行需求分析', '制定详细的项目里程碑'],
            commonMistakes: ['需求不明确', '时间估算不准确'],
            media: [
              {
                id: 'media-1',
                type: 'link' as const,
                url: 'https://chat.openai.com',
                title: 'ChatGPT - 需求分析助手'
              }
            ],
            subSteps: [
              { id: 'sub-1', order: 1, content: '确定项目类型和目标用户', completed: false },
              { id: 'sub-2', order: 2, content: '列出核心功能和特性', completed: false },
              { id: 'sub-3', order: 3, content: '制定开发时间表', completed: false }
            ]
          },
          {
            id: 'step-2',
            stepNumber: 2,
            title: '技术栈选择和环境搭建',
            description: '选择合适的技术栈，搭建开发环境。推荐使用Next.js + TypeScript + Tailwind CSS。',
            estimatedTime: 45,
            prerequisites: ['Node.js已安装'],
            tips: ['使用Create Next App快速初始化', '配置ESLint和Prettier'],
            commonMistakes: ['环境配置错误', '依赖版本冲突'],
            media: [
              {
                id: 'media-2',
                type: 'code' as const,
                url: 'npx create-next-app@latest my-app --typescript --tailwind --app',
                title: '创建Next.js项目',
                language: 'bash'
              }
            ],
            subSteps: [
              { id: 'sub-4', order: 1, content: '安装Node.js和npm', completed: false },
              { id: 'sub-5', order: 2, content: '创建Next.js项目', completed: false },
              { id: 'sub-6', order: 3, content: '配置开发环境', completed: false }
            ]
          },
          {
            id: 'step-3',
            stepNumber: 3,
            title: '使用AI生成代码',
            description: '利用AI工具生成基础代码结构，包括组件、页面和API路由。',
            estimatedTime: 60,
            prerequisites: ['项目环境已搭建'],
            tips: ['使用GitHub Copilot进行代码补全', '用ChatGPT生成复杂逻辑'],
            commonMistakes: ['完全依赖AI生成', '不检查代码质量'],
            media: [
              {
                id: 'media-3',
                type: 'link' as const,
                url: 'https://github.com/features/copilot',
                title: 'GitHub Copilot'
              }
            ],
            subSteps: [
              { id: 'sub-7', order: 1, content: '生成页面组件', completed: false },
              { id: 'sub-8', order: 2, content: '创建API路由', completed: false },
              { id: 'sub-9', order: 3, content: '设计数据模型', completed: false }
            ]
          },
          {
            id: 'step-4',
            stepNumber: 4,
            title: '测试和优化',
            description: '进行功能测试，性能优化，确保应用质量。',
            estimatedTime: 45,
            prerequisites: ['代码开发完成'],
            tips: ['使用AI生成测试用例', '进行代码审查'],
            commonMistakes: ['忽视性能优化', '测试不充分'],
            media: [
              {
                id: 'media-4',
                type: 'link' as const,
                url: 'https://jestjs.io',
                title: 'Jest测试框架'
              }
            ],
            subSteps: [
              { id: 'sub-10', order: 1, content: '编写单元测试', completed: false },
              { id: 'sub-11', order: 2, content: '性能优化', completed: false },
              { id: 'sub-12', order: 3, content: '代码审查', completed: false }
            ]
          }
        ],
        tags: ['AI', 'Web开发', 'Next.js', 'TypeScript'],
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      setFlow(mockFlow);
      
      // 初始化执行状态
      const initialExecution: FlowExecution = {
        id: `exec-${Date.now()}`,
        flowId: flowId,
        userId: 'current-user',
        status: 'pending',
        currentStep: 1,
        stepStatuses: {},
        notes: {},
        startedAt: new Date(),
        totalTime: 0,
        stepTimes: {}
      };
      
      // 初始化所有步骤状态为pending
      mockFlow.steps.forEach((step: Step) => {
        initialExecution.stepStatuses[step.stepNumber] = 'pending';
      });
      
      setExecution(initialExecution);
    } catch (error) {
      console.error('加载流程失败:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  // 开始执行
  const startExecution = () => {
    setIsExecuting(true);
    setStartTime(Date.now());
    
    if (execution) {
      setExecution({
        ...execution,
        status: 'in_progress',
        startedAt: new Date()
      });
    }
  };
  
  // 暂停/继续执行
  const togglePause = () => {
    const newPausedState = !isPaused;
    setIsPaused(newPausedState);
    
    if (newPausedState) {
      // 暂停
      setPausedTime(Date.now() - startTime);
    } else {
      // 继续
      setStartTime(Date.now() - pausedTime);
      setPausedTime(0);
    }
  };
  
  // 更新步骤状态
  const updateStepStatus = (stepNumber: number, status: StepStatus) => {
    if (!execution) return;
    
    const newExecution = {
      ...execution,
      stepStatuses: {
        ...execution.stepStatuses,
        [stepNumber]: status
      }
    };
    
    // 如果当前步骤完成，自动跳转到下一步
    if (status === 'completed' && stepNumber === currentStep && stepNumber < flow.steps.length) {
      setCurrentStep(stepNumber + 1);
    }
    
    setExecution(newExecution);
  };
  
  // 添加备注
  const addNote = (stepNumber: number, note: string) => {
    if (!execution) return;
    
    const newExecution = {
      ...execution,
      notes: {
        ...execution.notes,
        [stepNumber]: note
      }
    };
    
    setExecution(newExecution);
  };
  
  // 切换步骤展开状态
  const toggleStepExpanded = (stepNumber: number) => {
    const newExpanded = new Set(expandedSteps);
    if (newExpanded.has(stepNumber)) {
      newExpanded.delete(stepNumber);
    } else {
      newExpanded.add(stepNumber);
    }
    setExpandedSteps(newExpanded);
  };
  
  // 完成执行
  const completeExecution = () => {
    if (!execution) return;
    
    const completedSteps = Object.values(execution.stepStatuses).filter(
      status => status === 'completed'
    ).length;
    
    const newExecution = {
      ...execution,
      status: 'completed' as const,
      completedAt: new Date(),
      totalTime: executionTime
    };
    
    setExecution(newExecution);
    setIsExecuting(false);
    
    // 显示完成提示
    alert(`恭喜！流程执行完成！\n完成步骤: ${completedSteps}/${flow.steps.length}\n总用时: ${formatTime(Math.floor(executionTime / 60))}`);
  };
  
  // 渲染加载状态
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading size="lg" text="加载流程中..." />
      </div>
    );
  }
  
  // 渲染错误状态
  if (!flow || !execution) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-medium text-soft-black mb-2">流程不存在</h2>
          <p className="text-text-secondary mb-4">无法找到指定的流程</p>
          <Button onClick={() => router.push(ROUTES.MARKET)}>
            返回市场
          </Button>
        </div>
      </div>
    );
  }
  
  // 计算进度
  const completedSteps = Object.values(execution.stepStatuses).filter(
    status => status === 'completed'
  ).length;
  
  const progress = calculateProgress(completedSteps, flow.steps.length);
  
  return (
    <div className="min-h-screen bg-warm-white py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* 头部信息 */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              onClick={() => router.back()}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              返回
            </Button>
            
            <div className="flex items-center space-x-2">
              <Button
                variant={viewMode === 'list' ? 'primary' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                title="清单视图"
              >
                <List className="w-4 h-4" />
              </Button>
              
              <Button
                variant={viewMode === 'immersive' ? 'primary' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('immersive')}
                title="沉浸视图"
              >
                <Eye className="w-4 h-4" />
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowSettings(true)}
                title="设置"
              >
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          <Card>
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h1 className="text-2xl font-medium text-soft-black mb-2">{flow.title}</h1>
                <p className="text-text-secondary mb-4">{flow.description}</p>
                
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <span className="text-text-secondary">分类:</span>
                    <span className="font-medium">
                      {CATEGORY_CONFIG[flow.category as keyof typeof CATEGORY_CONFIG]?.name}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className="text-text-secondary">难度:</span>
                    <span className="font-medium">
                      {DIFFICULTY_CONFIG[flow.difficulty as keyof typeof DIFFICULTY_CONFIG]?.name}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-text-secondary" />
                    <span className="font-medium">{formatTime(flow.estimatedTime)}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className="text-text-secondary">进度:</span>
                    <span className="font-medium">{progress}%</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                {!isExecuting ? (
                  <Button onClick={startExecution}>
                    <Play className="w-4 h-4 mr-2" />
                    开始执行
                  </Button>
                ) : (
                  <Button
                    variant={isPaused ? 'primary' : 'secondary'}
                    onClick={togglePause}
                  >
                    {isPaused ? (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        继续
                      </>
                    ) : (
                      <>
                        <Pause className="w-4 h-4 mr-2" />
                        暂停
                      </>
                    )}
                  </Button>
                )}
              </div>
            </div>
            
            <ProgressTracker
              currentStep={currentStep}
              totalSteps={flow.steps.length}
              stepStatuses={execution.stepStatuses}
              executionTime={executionTime}
              estimatedTime={flow.estimatedTime * 60}
              isPaused={isPaused}
              onStepClick={(stepNumber) => setCurrentStep(stepNumber)}
              onTogglePause={togglePause}
            />
          </Card>
        </div>
        
        {/* 步骤内容 */}
        {viewMode === 'list' ? (
          <div className="space-y-4">
            {flow.steps.map((step: Step, index: number) => (
              <StepCard
                key={step.id}
                step={step}
                stepNumber={step.stepNumber}
                totalSteps={flow.steps.length}
                status={execution.stepStatuses[step.stepNumber] || 'pending'}
                isExpanded={expandedSteps.has(step.stepNumber)}
                note={execution.notes[step.stepNumber] || ''}
                executionTime={execution.stepTimes[step.stepNumber]}
                estimatedTime={step.estimatedTime}
                onStatusChange={(status) => updateStepStatus(step.stepNumber, status)}
                onAddNote={(note) => addNote(step.stepNumber, note)}
                onToggleExpand={() => toggleStepExpanded(step.stepNumber)}
                viewMode="list"
              />
            ))}
          </div>
        ) : (
          <div className="max-w-4xl mx-auto">
            {flow.steps.map((step: Step) => (
              step.stepNumber === currentStep && (
                <StepCard
                  key={step.id}
                  step={step}
                  stepNumber={step.stepNumber}
                  totalSteps={flow.steps.length}
                  status={execution.stepStatuses[step.stepNumber] || 'pending'}
                  isExpanded={true}
                  note={execution.notes[step.stepNumber] || ''}
                  executionTime={execution.stepTimes[step.stepNumber]}
                  estimatedTime={step.estimatedTime}
                  onStatusChange={(status) => updateStepStatus(step.stepNumber, status)}
                  onAddNote={(note) => addNote(step.stepNumber, note)}
                  onStartExecution={() => {
                    if (!isExecuting) startExecution();
                  }}
                  viewMode="immersive"
                />
              )
            ))}
            
            {/* 沉浸视图导航 */}
            <div className="flex items-center justify-between mt-8">
              <Button
                variant="ghost"
                onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                disabled={currentStep === 1}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                上一步
              </Button>
              
              <div className="flex items-center space-x-4">
                <span className="text-text-secondary">
                  步骤 {currentStep} / {flow.steps.length}
                </span>
                
                {currentStep === flow.steps.length && (
                  <Button
                    onClick={completeExecution}
                    disabled={execution.stepStatuses[currentStep] !== 'completed'}
                  >
                    <Check className="w-4 h-4 mr-2" />
                    完成流程
                  </Button>
                )}
              </div>
              
              <Button
                variant="ghost"
                onClick={() => setCurrentStep(Math.min(flow.steps.length, currentStep + 1))}
                disabled={currentStep === flow.steps.length}
              >
                下一步
                <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
              </Button>
            </div>
          </div>
        )}
      </div>
      
      {/* 设置模态框 */}
      <Modal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        title="执行设置"
      >
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-medium text-soft-black mb-2">视图设置</h3>
            <div className="space-y-2">
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="viewMode"
                  value="list"
                  checked={viewMode === 'list'}
                  onChange={() => setViewMode('list')}
                  className="text-accent-blue focus:ring-accent-blue"
                />
                <span>清单视图</span>
              </label>
              
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="viewMode"
                  value="immersive"
                  checked={viewMode === 'immersive'}
                  onChange={() => setViewMode('immersive')}
                  className="text-accent-blue focus:ring-accent-blue"
                />
                <span>沉浸视图</span>
              </label>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-medium text-soft-black mb-2">快捷键</h3>
            <div className="text-sm text-text-secondary space-y-1">
              <div>空格键: 标记当前步骤完成</div>
              <div>J/K: 上一个/下一个步骤</div>
              <div>L: 切换清单/沉浸视图</div>
              <div>M: 添加备注</div>
            </div>
          </div>
        </div>
        
        <div className="flex justify-end mt-6">
          <Button onClick={() => setShowSettings(false)}>
            关闭
          </Button>
        </div>
      </Modal>
    </div>
  );
}