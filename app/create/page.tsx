// The Way (一道) - 创建流程页面

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Progress } from '@/components/ui/Progress';
import { Modal } from '@/components/ui/Modal';
import { StepCard } from '@/components/flow/StepCard';
import { CreateStepData, StepStatus } from '@/lib/types';
import { 
  generateId, 
  formatTime, 
  debounce
} from '@/lib/utils';
import { 
  PLACEHOLDER_TEXTS,
  CATEGORY_CONFIG,
  DIFFICULTY_CONFIG
} from '@/lib/constants';
import { ROUTES } from '@/lib/constants';
import { 
  Plus, 
  Save, 
  Publish, 
  ArrowLeft, 
  ArrowRight, 
  Trash2,
  Tag,
  Clock,
  DollarSign,
  Eye,
  Check
} from 'lucide-react';

// 创建步骤
interface CreateStep extends CreateStepData {
  id: string;
}

// 流程数据
interface FlowData {
  title: string;
  description: string;
  category: string;
  difficulty: string;
  estimatedTime: number;
  tags: string[];
  steps: CreateStep[];
  isPublic: boolean;
  price?: number;
}

// 页面状态
enum CreatePage {
  TYPE_SELECTION = 'type_selection',
  STEP_CREATION = 'step_creation',
  METADATA = 'metadata',
  PREVIEW = 'preview'
}

export default function CreateFlowPage() {
  const router = useRouter();
  
  // 状态管理
  const [currentPage, setCurrentPage] = useState<CreatePage>(CreatePage.TYPE_SELECTION);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [flowData, setFlowData] = useState<FlowData>({
    title: '',
    description: '',
    category: 'development',
    difficulty: 'beginner',
    estimatedTime: 60,
    tags: [],
    steps: [],
    isPublic: false,
    price: undefined
  });
  
  const [tagInput, setTagInput] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  
  // 自动保存
  const autoSave = useCallback(
    debounce(() => {
      // 这里实现自动保存逻辑
      console.log('自动保存草稿');
    }, 3000),
    []
  );
  
  // 监听数据变化，触发自动保存
  useEffect(() => {
    if (flowData.steps.length > 0) {
      autoSave();
    }
  }, [flowData, autoSave]);
  
  // 键盘快捷键
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case 's':
            e.preventDefault();
            handleSaveDraft();
            break;
          case 'Enter':
            if (currentPage === CreatePage.STEP_CREATION) {
              handleAddStep();
            }
            break;
        }
      }
    };
    
    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  });
  
  // 处理步骤数据更新
  const updateStepData = (index: number, field: keyof CreateStep, value: any) => {
    const newSteps = [...flowData.steps];
    newSteps[index] = { ...newSteps[index], [field]: value };
    setFlowData({ ...flowData, steps: newSteps });
  };
  
  // 添加新步骤
  const handleAddStep = () => {
    const newStep: CreateStep = {
      id: generateId(),
      title: '',
      description: '',
      media: [],
      subSteps: [],
      prerequisites: [],
      tips: [],
      commonMistakes: []
    };
    
    setFlowData({ ...flowData, steps: [...flowData.steps, newStep] });
    setCurrentStepIndex(flowData.steps.length);
  };
  
  // 删除步骤
  const handleDeleteStep = (index: number) => {
    const newSteps = flowData.steps.filter((_, i) => i !== index);
    setFlowData({ ...flowData, steps: newSteps });
    
    if (currentStepIndex >= newSteps.length) {
      setCurrentStepIndex(Math.max(0, newSteps.length - 1));
    }
  };
  
  // 添加标签
  const handleAddTag = () => {
    if (tagInput.trim() && !flowData.tags.includes(tagInput.trim())) {
      setFlowData({ ...flowData, tags: [...flowData.tags, tagInput.trim()] });
      setTagInput('');
    }
  };
  
  // 删除标签
  const handleRemoveTag = (tagToRemove: string) => {
    setFlowData({ 
      ...flowData, 
      tags: flowData.tags.filter(tag => tag !== tagToRemove) 
    });
  };
  
  // 保存草稿
  const handleSaveDraft = async () => {
    setIsSaving(true);
    try {
      // 这里实现保存草稿的API调用
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('草稿已保存');
    } catch (error) {
      console.error('保存失败:', error);
    } finally {
      setIsSaving(false);
    }
  };
  
  // 发布流程
  const handlePublish = async () => {
    if (!flowData.title.trim()) {
      alert('请输入流程标题');
      return;
    }
    
    if (flowData.steps.length === 0) {
      alert('请至少添加一个步骤');
      return;
    }
    
    setIsPublishing(true);
    try {
      // 这里实现发布流程的API调用
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log('流程已发布');
      router.push(ROUTES.MARKET);
    } catch (error) {
      console.error('发布失败:', error);
    } finally {
      setIsPublishing(false);
    }
  };
  
  // 计算进度
  const calculateProgress = () => {
    switch (currentPage) {
      case CreatePage.TYPE_SELECTION:
        return 25;
      case CreatePage.STEP_CREATION:
        return 50;
      case CreatePage.METADATA:
        return 75;
      case CreatePage.PREVIEW:
        return 100;
      default:
        return 0;
    }
  };
  
  // 渲染类型选择页面
  const renderTypeSelection = () => (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-medium text-soft-black mb-2">选择流程类型</h2>
        <p className="text-text-secondary">选择最适合的分类，帮助用户找到你的流程</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Object.entries(CATEGORY_CONFIG).map(([key, config]) => (
          <Card
            key={key}
            hoverable
            className={cn(
              'cursor-pointer transition-all duration-200',
              flowData.category === key && 'ring-2 ring-accent-blue'
            )}
            onClick={() => setFlowData({ ...flowData, category: key })}
          >
            <div className="flex items-center space-x-3">
              <div className="text-3xl">{config.icon}</div>
              <div>
                <h3 className="font-medium text-soft-black">{config.name}</h3>
                <p className="text-sm text-text-secondary">{config.description}</p>
              </div>
              {flowData.category === key && (
                <Check className="w-5 h-5 text-accent-blue ml-auto" />
              )}
            </div>
          </Card>
        ))}
      </div>
      
      <div className="flex justify-end mt-8">
        <Button
          onClick={() => setCurrentPage(CreatePage.STEP_CREATION)}
          disabled={!flowData.category}
        >
          下一步
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
  
  // 渲染步骤创建页面
  const renderStepCreation = () => (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-medium text-soft-black mb-2">创建步骤</h2>
        <p className="text-text-secondary">将复杂任务分解为简单易懂的步骤</p>
      </div>
      
      {/* 步骤列表 */}
      <div className="space-y-4 mb-6">
        {flowData.steps.map((step, index) => (
          <Card
            key={step.id}
            className={cn(
              'cursor-pointer transition-all duration-200',
              currentStepIndex === index && 'ring-2 ring-accent-blue'
            )}
            onClick={() => setCurrentStepIndex(index)}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-accent-blue text-white rounded-full flex items-center justify-center text-sm font-medium">
                  {index + 1}
                </div>
                <h3 className="font-medium text-soft-black">
                  {step.title || `步骤 ${index + 1}`}
                </h3>
              </div>
              
              <Button
                size="sm"
                variant="ghost"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteStep(index);
                }}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
            
            {currentStepIndex === index && (
              <div className="space-y-4 animate-fade-in">
                <Input
                  label="步骤标题"
                  placeholder="输入步骤标题..."
                  value={step.title}
                  onChange={(e) => updateStepData(index, 'title', e.target.value)}
                  required
                />
                
                <Textarea
                  label="详细说明"
                  placeholder="详细描述这个步骤的具体操作..."
                  value={step.description}
                  onChange={(e) => updateStepData(index, 'description', e.target.value)}
                  rows={4}
                  required
                />
                
                <Input
                  label="预计时间（分钟）"
                  type="number"
                  placeholder="30"
                  value={step.estimatedTime || ''}
                  onChange={(e) => updateStepData(index, 'estimatedTime', parseInt(e.target.value) || 0)}
                />
                
                <Textarea
                  label="前置条件"
                  placeholder="执行此步骤前需要满足的条件..."
                  value={step.prerequisites?.join('\n') || ''}
                  onChange={(e) => updateStepData(index, 'prerequisites', e.target.value.split('\n').filter(p => p.trim()))}
                  rows={3}
                  helperText="每行一个条件"
                />
                
                <Textarea
                  label="提示"
                  placeholder="执行此步骤的实用技巧..."
                  value={step.tips?.join('\n') || ''}
                  onChange={(e) => updateStepData(index, 'tips', e.target.value.split('\n').filter(t => t.trim()))}
                  rows={3}
                  helperText="每行一个提示"
                />
                
                <Textarea
                  label="常见错误"
                  placeholder="执行此步骤时容易犯的错误..."
                  value={step.commonMistakes?.join('\n') || ''}
                  onChange={(e) => updateStepData(index, 'commonMistakes', e.target.value.split('\n').filter(m => m.trim()))}
                  rows={3}
                  helperText="每行一个错误"
                />
              </div>
            )}
          </Card>
        ))}
      </div>
      
      {/* 添加步骤按钮 */}
      <div className="flex justify-center mb-6">
        <Button
          variant="secondary"
          onClick={handleAddStep}
          className="w-full max-w-md"
        >
          <Plus className="w-4 h-4 mr-2" />
          添加步骤
        </Button>
      </div>
      
      {/* 操作按钮 */}
      <div className="flex justify-between">
        <Button
          variant="ghost"
          onClick={() => setCurrentPage(CreatePage.TYPE_SELECTION)}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          上一步
        </Button>
        
        <Button
          onClick={() => setCurrentPage(CreatePage.METADATA)}
          disabled={flowData.steps.length === 0}
        >
          下一步
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
  
  // 渲染元数据页面
  const renderMetadata = () => (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-medium text-soft-black mb-2">完善信息</h2>
        <p className="text-text-secondary">填写流程的基本信息和发布设置</p>
      </div>
      
      <div className="space-y-6">
        <Input
          label="流程标题"
          placeholder="给你的流程起个名字..."
          value={flowData.title}
          onChange={(e) => setFlowData({ ...flowData, title: e.target.value })}
          required
        />
        
        <Textarea
          label="流程简介"
          placeholder="简单描述这个流程的用途和目标..."
          value={flowData.description}
          onChange={(e) => setFlowData({ ...flowData, description: e.target.value })}
          rows={3}
        />
        
        {/* 难度选择 */}
        <div>
          <label className="block text-sm font-medium text-soft-black mb-2">
            难度等级
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {Object.entries(DIFFICULTY_CONFIG).map(([key, config]) => (
              <Button
                key={key}
                variant={flowData.difficulty === key ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => setFlowData({ ...flowData, difficulty: key })}
              >
                {config.name}
              </Button>
            ))}
          </div>
        </div>
        
        {/* 预计时间 */}
        <div>
          <label className="block text-sm font-medium text-soft-black mb-2">
            预计总时长
          </label>
          <div className="flex items-center space-x-2">
            <Input
              type="number"
              placeholder="60"
              value={flowData.estimatedTime || ''}
              onChange={(e) => setFlowData({ ...flowData, estimatedTime: parseInt(e.target.value) || 0 })}
              className="flex-1"
            />
            <span className="text-text-secondary">分钟</span>
          </div>
        </div>
        
        {/* 标签 */}
        <div>
          <label className="block text-sm font-medium text-soft-black mb-2">
            标签
          </label>
          <div className="flex items-center space-x-2 mb-2">
            <Input
              placeholder="输入标签后按回车..."
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddTag();
                }
              }}
              className="flex-1"
            />
            <Button size="sm" onClick={handleAddTag}>
              <Tag className="w-4 h-4" />
            </Button>
          </div>
          
          {flowData.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {flowData.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-accent-blue/10 text-accent-blue"
                >
                  {tag}
                  <button
                    onClick={() => handleRemoveTag(tag)}
                    className="ml-2 hover:text-accent-blue/70"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
        
        {/* 发布设置 */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-soft-black">发布设置</h3>
          
          <div className="space-y-3">
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={flowData.isPublic}
                onChange={(e) => setFlowData({ ...flowData, isPublic: e.target.checked })}
                className="rounded border-border-light text-accent-blue focus:ring-accent-blue"
              />
              <span className="text-sm text-soft-black">公开发布（所有人都可以看到）</span>
            </label>
            
            {flowData.isPublic && (
              <div className="ml-6 space-y-3">
                <label className="flex items-center space-x-3">
                  <input
                    type="radio"
                    name="pricing"
                    value="free"
                    checked={!flowData.price}
                    onChange={() => setFlowData({ ...flowData, price: undefined })}
                    className="text-accent-blue focus:ring-accent-blue"
                  />
                  <span className="text-sm text-soft-black">免费</span>
                </label>
                
                <label className="flex items-center space-x-3">
                  <input
                    type="radio"
                    name="pricing"
                    value="paid"
                    checked={!!flowData.price}
                    onChange={() => setFlowData({ ...flowData, price: 9.99 })}
                    className="text-accent-blue focus:ring-accent-blue"
                  />
                  <span className="text-sm text-soft-black">付费</span>
                </label>
                
                {flowData.price && (
                  <div className="ml-6 flex items-center space-x-2">
                    <Input
                      type="number"
                      placeholder="9.99"
                      value={flowData.price || ''}
                      onChange={(e) => setFlowData({ ...flowData, price: parseFloat(e.target.value) || 0 })}
                      className="w-32"
                      step="0.01"
                      min="0"
                    />
                    <span className="text-text-secondary">元</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      
      <div className="flex justify-between mt-8">
        <Button
          variant="ghost"
          onClick={() => setCurrentPage(CreatePage.STEP_CREATION)}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          上一步
        </Button>
        
        <div className="flex space-x-2">
          <Button
            variant="secondary"
            onClick={handleSaveDraft}
            loading={isSaving}
          >
            <Save className="w-4 h-4 mr-2" />
            保存草稿
          </Button>
          
          <Button
            onClick={() => setCurrentPage(CreatePage.PREVIEW)}
          >
            预览
            <Eye className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
  
  // 渲染预览页面
  const renderPreview = () => (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-medium text-soft-black mb-2">预览流程</h2>
        <p className="text-text-secondary">检查流程内容，确认无误后发布</p>
      </div>
      
      {/* 流程信息 */}
      <Card className="mb-6">
        <h3 className="text-xl font-medium text-soft-black mb-2">{flowData.title || '未命名流程'}</h3>
        <p className="text-text-secondary mb-4">{flowData.description}</p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <span className="text-text-secondary">分类:</span>
            <span className="ml-2 font-medium">
              {CATEGORY_CONFIG[flowData.category as keyof typeof CATEGORY_CONFIG]?.name}
            </span>
          </div>
          
          <div>
            <span className="text-text-secondary">难度:</span>
            <span className="ml-2 font-medium">
              {DIFFICULTY_CONFIG[flowData.difficulty as keyof typeof DIFFICULTY_CONFIG]?.name}
            </span>
          </div>
          
          <div>
            <span className="text-text-secondary">时长:</span>
            <span className="ml-2 font-medium">{formatTime(flowData.estimatedTime)}</span>
          </div>
          
          <div>
            <span className="text-text-secondary">步骤:</span>
            <span className="ml-2 font-medium">{flowData.steps.length} 个</span>
          </div>
        </div>
        
        {flowData.tags.length > 0 && (
          <div className="mt-4">
            <span className="text-text-secondary text-sm">标签:</span>
            <div className="flex flex-wrap gap-2 mt-2">
              {flowData.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-accent-blue/10 text-accent-blue text-xs rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </Card>
      
      {/* 步骤预览 */}
      <div className="space-y-4 mb-6">
        <h3 className="text-lg font-medium text-soft-black">步骤预览</h3>
        
        {flowData.steps.map((step, index) => (
          <StepCard
            key={step.id}
            step={{
              ...step,
              stepNumber: index + 1,
              flowId: '',
              media: step.media || [],
              subSteps: step.subSteps || [],
              prerequisites: step.prerequisites || [],
              tips: step.tips || [],
              commonMistakes: step.commonMistakes || []
            }}
            stepNumber={index + 1}
            totalSteps={flowData.steps.length}
            status="pending"
            isExpanded={false}
            onStatusChange={() => {}}
            onAddNote={() => {}}
            viewMode="list"
          />
        ))}
      </div>
      
      <div className="flex justify-between">
        <Button
          variant="ghost"
          onClick={() => setCurrentPage(CreatePage.METADATA)}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          返回编辑
        </Button>
        
        <div className="flex space-x-2">
          <Button
            variant="secondary"
            onClick={handleSaveDraft}
            loading={isSaving}
          >
            <Save className="w-4 h-4 mr-2" />
            保存草稿
          </Button>
          
          <Button
            onClick={handlePublish}
            loading={isPublishing}
          >
            <Publish className="w-4 h-4 mr-2" />
            发布流程
          </Button>
        </div>
      </div>
    </div>
  );
  
  return (
    <div className="min-h-screen bg-warm-white py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* 进度条 */}
        <div className="mb-8">
          <Progress value={calculateProgress()} showPercentage />
        </div>
        
        {/* 页面内容 */}
        {currentPage === CreatePage.TYPE_SELECTION && renderTypeSelection()}
        {currentPage === CreatePage.STEP_CREATION && renderStepCreation()}
        {currentPage === CreatePage.METADATA && renderMetadata()}
        {currentPage === CreatePage.PREVIEW && renderPreview()}
        
        {/* 快捷键提示 */}
        <div className="fixed bottom-4 right-4 text-xs text-text-secondary bg-white/80 backdrop-blur-sm p-3 rounded-lg shadow-sm">
          <div>快捷键:</div>
          <div>Ctrl+S: 保存草稿</div>
          <div>Ctrl+Enter: 添加步骤</div>
        </div>
      </div>
    </div>
  );
}