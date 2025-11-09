// The Way (一道) - 进度跟踪器组件

import React from 'react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/Progress';
import { StepStatus } from '@/lib/types';
import { Check, SkipForward, Clock, Play, Pause } from 'lucide-react';

export interface ProgressTrackerProps {
  currentStep: number;
  totalSteps: number;
  stepStatuses: Record<string, StepStatus>;
  executionTime?: number;
  estimatedTime?: number;
  isPaused?: boolean;
  onStepClick?: (stepNumber: number) => void;
  onTogglePause?: () => void;
  className?: string;
}

export const ProgressTracker: React.FC<ProgressTrackerProps> = ({
  currentStep,
  totalSteps,
  stepStatuses,
  executionTime = 0,
  estimatedTime,
  isPaused = false,
  onStepClick,
  onTogglePause,
  className
}) => {
  const completedSteps = Object.values(stepStatuses).filter(
    status => status === 'completed'
  ).length;
  
  const skippedSteps = Object.values(stepStatuses).filter(
    status => status === 'skipped'
  ).length;
  
  const progress = totalSteps > 0 ? (completedSteps / totalSteps) * 100 : 0;
  
  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };
  
  const getStepIcon = (stepNumber: number) => {
    const status = stepStatuses[stepNumber];
    const isCurrent = stepNumber === currentStep;
    const isCompleted = status === 'completed';
    const isSkipped = status === 'skipped';
    
    if (isCompleted) {
      return <Check className="w-4 h-4 text-white" />;
    }
    
    if (isSkipped) {
      return <SkipForward className="w-4 h-4 text-white" />;
    }
    
    if (isCurrent) {
      return <Play className="w-4 h-4 text-white" />;
    }
    
    return <Clock className="w-4 h-4 text-gray-400" />;
  };
  
  const getStepStatus = (stepNumber: number) => {
    const status = stepStatuses[stepNumber];
    const isCurrent = stepNumber === currentStep;
    
    if (status === 'completed') {
      return 'completed';
    }
    
    if (status === 'skipped') {
      return 'skipped';
    }
    
    if (isCurrent) {
      return 'current';
    }
    
    return 'pending';
  };
  
  const stepStatusClasses = {
    pending: 'bg-gray-200 text-gray-600',
    current: 'bg-accent-blue text-white',
    completed: 'bg-green-500 text-white',
    skipped: 'bg-yellow-500 text-white'
  };
  
  return (
    <div className={cn('bg-white rounded-lg shadow-sm border border-border-light p-6', className)}>
      {/* 总体进度 */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-medium text-soft-black">执行进度</h3>
          <span className="text-sm text-text-secondary">
            {completedSteps + skippedSteps} / {totalSteps} 步骤完成
          </span>
        </div>
        
        <Progress
          value={completedSteps + skippedSteps}
          max={totalSteps}
          showPercentage
        />
      </div>
      
      {/* 统计信息 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center">
          <div className="text-2xl font-bold text-accent-blue">{completedSteps}</div>
          <div className="text-sm text-text-secondary">已完成</div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-yellow-500">{skippedSteps}</div>
          <div className="text-sm text-text-secondary">已跳过</div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-soft-black">{formatTime(executionTime)}</div>
          <div className="text-sm text-text-secondary">已用时</div>
        </div>
        
        {estimatedTime && (
          <div className="text-center">
            <div className="text-2xl font-bold text-text-secondary">
              {Math.floor(estimatedTime / 60)}:{(estimatedTime % 60).toString().padStart(2, '0')}
            </div>
            <div className="text-sm text-text-secondary">预计总时长</div>
          </div>
        )}
      </div>
      
      {/* 步骤指示器 */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs text-text-secondary mb-2">
          <span>步骤进度</span>
          <span>第 {currentStep} 步，共 {totalSteps} 步</span>
        </div>
        
        <div className="flex items-center space-x-2 overflow-x-auto pb-2">
          {Array.from({ length: totalSteps }, (_, i) => {
            const stepNumber = i + 1;
            const status = getStepStatus(stepNumber);
            const isClickable = onStepClick && status !== 'pending';
            
            return (
              <div key={stepNumber} className="flex items-center">
                <button
                  onClick={() => isClickable && onStepClick(stepNumber)}
                  disabled={!isClickable}
                  className={cn(
                    'flex items-center justify-center w-8 h-8 rounded-full transition-all duration-200',
                    stepStatusClasses[status],
                    isClickable && 'hover:scale-110 cursor-pointer',
                    !isClickable && 'cursor-not-allowed'
                  )}
                  title={`步骤 ${stepNumber}`}
                >
                  {getStepIcon(stepNumber)}
                </button>
                
                {stepNumber < totalSteps && (
                  <div className={cn(
                    'w-8 h-0.5',
                    stepNumber < currentStep || status === 'completed' ? 'bg-green-500' : 'bg-gray-200'
                  )} />
                )}
              </div>
            );
          })}
        </div>
      </div>
      
      {/* 控制按钮 */}
      {onTogglePause && (
        <div className="flex items-center justify-center">
          <button
            onClick={onTogglePause}
            className={cn(
              'flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors',
              isPaused 
                ? 'bg-green-500 text-white hover:bg-green-600' 
                : 'bg-yellow-500 text-white hover:bg-yellow-600'
            )}
          >
            {isPaused ? (
              <>
                <Play className="w-4 h-4" />
                <span>继续</span>
              </>
            ) : (
              <>
                <Pause className="w-4 h-4" />
                <span>暂停</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};

ProgressTracker.displayName = 'ProgressTracker';