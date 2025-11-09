// The Way (一道) - 步骤卡片组件

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Progress } from '@/components/ui/Progress';
import { Step, StepStatus, MediaItem } from '@/lib/types';
import { ChevronDown, ChevronUp, Check, SkipForward, MessageSquare, Play, Clock } from 'lucide-react';

export interface StepCardProps {
  step: Step;
  stepNumber: number;
  totalSteps: number;
  status: StepStatus;
  isExpanded?: boolean;
  note?: string;
  executionTime?: number;
  estimatedTime?: number;
  onStatusChange: (status: StepStatus) => void;
  onAddNote: (note: string) => void;
  onToggleExpand?: () => void;
  onStartExecution?: () => void;
  viewMode?: 'list' | 'immersive';
}

export const StepCard: React.FC<StepCardProps> = ({
  step,
  stepNumber,
  totalSteps,
  status,
  isExpanded = false,
  note,
  executionTime,
  estimatedTime,
  onStatusChange,
  onAddNote,
  onToggleExpand,
  onStartExecution,
  viewMode = 'list'
}) => {
  const [noteText, setNoteText] = useState(note || '');
  const [showNoteInput, setShowNoteInput] = useState(false);
  
  const statusConfig = {
    pending: {
      icon: <Clock className="w-4 h-4" />,
      text: '待完成',
      color: 'text-gray-600 bg-gray-100',
      buttonText: '开始'
    },
    completed: {
      icon: <Check className="w-4 h-4" />,
      text: '已完成',
      color: 'text-green-600 bg-green-100',
      buttonText: '重新执行'
    },
    skipped: {
      icon: <SkipForward className="w-4 h-4" />,
      text: '已跳过',
      color: 'text-yellow-600 bg-yellow-100',
      buttonText: '执行'
    }
  };
  
  const currentStatus = statusConfig[status];
  
  const handleSaveNote = () => {
    onAddNote(noteText);
    setShowNoteInput(false);
  };
  
  const renderMedia = (media: MediaItem) => {
    switch (media.type) {
      case 'image':
        return (
          <img
            src={media.url}
            alt={media.title || '步骤图片'}
            className="w-full h-48 object-cover rounded-lg"
          />
        );
      case 'video':
        return (
          <video
            src={media.url}
            controls
            className="w-full h-48 rounded-lg"
            title={media.title || '步骤视频'}
          />
        );
      case 'code':
        return (
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
            <code>{media.url}</code>
          </pre>
        );
      case 'link':
        return (
          <a
            href={media.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 text-accent-blue hover:underline"
          >
            <span>{media.title || '相关链接'}</span>
          </a>
        );
      default:
        return null;
    }
  };
  
  const cardContent = (
    <>
      {/* 头部 */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-accent-blue text-white text-sm font-medium">
            {stepNumber}
          </div>
          
          <div>
            <h3 className="text-lg font-medium text-soft-black">{step.title}</h3>
            <div className="flex items-center space-x-2 mt-1">
              <span className={cn('inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs', currentStatus.color)}>
                {currentStatus.icon}
                <span>{currentStatus.text}</span>
              </span>
              
              {estimatedTime && (
                <span className="text-xs text-text-secondary">
                  预计: {estimatedTime}分钟
                </span>
              )}
              
              {executionTime && (
                <span className="text-xs text-text-secondary">
                  实际: {executionTime}分钟
                </span>
              )}
            </div>
          </div>
        </div>
        
        {viewMode === 'list' && (
          <button
            onClick={onToggleExpand}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        )}
      </div>
      
      {/* 内容区域 */}
      {isExpanded && (
        <div className="space-y-4 animate-fade-in">
          {/* 描述 */}
          <p className="text-text-secondary">{step.description}</p>
          
          {/* 前置条件 */}
          {step.prerequisites.length > 0 && (
            <div>
              <h4 className="text-sm font-medium text-soft-black mb-2">前置条件</h4>
              <ul className="list-disc list-inside space-y-1">
                {step.prerequisites.map((prereq, index) => (
                  <li key={index} className="text-sm text-text-secondary">{prereq}</li>
                ))}
              </ul>
            </div>
          )}
          
          {/* 媒体内容 */}
          {step.media.length > 0 && (
            <div className="space-y-3">
              {step.media.map((media) => (
                <div key={media.id}>
                  {renderMedia(media)}
                  {media.description && (
                    <p className="text-sm text-text-secondary mt-2">{media.description}</p>
                  )}
                </div>
              ))}
            </div>
          )}
          
          {/* 子步骤 */}
          {step.subSteps.length > 0 && (
            <div>
              <h4 className="text-sm font-medium text-soft-black mb-2">检查清单</h4>
              <div className="space-y-2">
                {step.subSteps.map((subStep) => (
                  <label key={subStep.id} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={subStep.completed}
                      onChange={() => {}}
                      className="rounded border-border-light text-accent-blue focus:ring-accent-blue"
                    />
                    <span className="text-sm text-text-secondary">{subStep.content}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
          
          {/* 提示 */}
          {step.tips && step.tips.length > 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <h4 className="text-sm font-medium text-blue-800 mb-2">💡 提示</h4>
              <ul className="list-disc list-inside space-y-1">
                {step.tips.map((tip, index) => (
                  <li key={index} className="text-sm text-blue-700">{tip}</li>
                ))}
              </ul>
            </div>
          )}
          
          {/* 常见错误 */}
          {step.commonMistakes && step.commonMistakes.length > 0 && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <h4 className="text-sm font-medium text-yellow-800 mb-2">⚠️ 常见错误</h4>
              <ul className="list-disc list-inside space-y-1">
                {step.commonMistakes.map((mistake, index) => (
                  <li key={index} className="text-sm text-yellow-700">{mistake}</li>
                ))}
              </ul>
            </div>
          )}
          
          {/* 备注 */}
          {note && !showNoteInput && (
            <div className="bg-gray-50 border border-border-light rounded-lg p-3">
              <h4 className="text-sm font-medium text-soft-black mb-2">📝 备注</h4>
              <p className="text-sm text-text-secondary">{note}</p>
            </div>
          )}
          
          {/* 备注输入 */}
          {showNoteInput && (
            <div className="space-y-2">
              <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="添加备注或心得体会..."
                className="w-full p-3 border border-border-light rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-accent-blue/20 focus:border-accent-blue"
                rows={3}
              />
              <div className="flex space-x-2">
                <Button size="sm" onClick={handleSaveNote}>
                  保存备注
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setShowNoteInput(false)}>
                  取消
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
      
      {/* 操作按钮 */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border-light">
        <div className="flex space-x-2">
          <Button
            size="sm"
            onClick={() => onStatusChange('completed')}
            disabled={status === 'completed'}
          >
            <Check className="w-4 h-4 mr-1" />
            完成
          </Button>
          
          <Button
            size="sm"
            variant="ghost"
            onClick={() => onStatusChange('skipped')}
            disabled={status === 'skipped'}
          >
            <SkipForward className="w-4 h-4 mr-1" />
            跳过
          </Button>
          
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setShowNoteInput(!showNoteInput)}
          >
            <MessageSquare className="w-4 h-4 mr-1" />
            备注
          </Button>
        </div>
        
        {viewMode === 'immersive' && status === 'pending' && (
          <Button size="sm" onClick={onStartExecution}>
            <Play className="w-4 h-4 mr-1" />
            开始
          </Button>
        )}
      </div>
    </>
  );
  
  if (viewMode === 'immersive') {
    return (
      <div className="max-w-4xl mx-auto">
        {cardContent}
      </div>
    );
  }
  
  return (
    <Card
      className={cn(
        'mb-4 transition-all duration-200',
        status === 'completed' && 'opacity-75',
        isExpanded && 'ring-2 ring-accent-blue/20'
      )}
    >
      {cardContent}
    </Card>
  );
};

StepCard.displayName = 'StepCard';