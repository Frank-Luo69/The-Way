// The Way (一道) - 搜索过滤器组件

import React from 'react';
import { cn } from '@/lib/utils';
import { FilterOptions } from '@/lib/types';
import { CATEGORY_CONFIG, DIFFICULTY_CONFIG } from '@/lib/constants';

export interface SearchFilterProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
  className?: string;
}

export const SearchFilter: React.FC<SearchFilterProps> = ({
  filters,
  onFiltersChange,
  className
}) => {
  const handleFilterChange = (key: keyof FilterOptions, value: any) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };
  
  const clearFilters = () => {
    onFiltersChange({
      category: undefined,
      difficulty: undefined,
      estimatedTime: undefined,
      rating: undefined,
      price: undefined,
      tags: undefined,
      isFree: undefined
    });
  };
  
  return (
    <div className={cn('space-y-6', className)}>
      {/* 分类筛选 */}
      <div>
        <h4 className="text-sm font-medium text-soft-black mb-3">分类</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {Object.entries(CATEGORY_CONFIG).map(([key, config]) => (
            <button
              key={key}
              onClick={() => handleFilterChange('category', 
                filters.category === key ? undefined : key
              )}
              className={cn(
                'flex items-center space-x-2 p-3 rounded-lg border transition-colors text-left',
                filters.category === key
                  ? 'border-accent-blue bg-accent-blue/10'
                  : 'border-border-light hover:border-gray-300'
              )}
            >
              <span className="text-lg">{config.icon}</span>
              <div>
                <div className="text-sm font-medium text-soft-black">{config.name}</div>
                <div className="text-xs text-text-secondary">{config.description}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
      
      {/* 难度筛选 */}
      <div>
        <h4 className="text-sm font-medium text-soft-black mb-3">难度等级</h4>
        <div className="flex flex-wrap gap-2">
          {Object.entries(DIFFICULTY_CONFIG).map(([key, config]) => (
            <button
              key={key}
              onClick={() => handleFilterChange('difficulty',
                filters.difficulty === key ? undefined : key
              )}
              className={cn(
                'px-4 py-2 rounded-lg border transition-colors text-sm',
                filters.difficulty === key
                  ? 'border-accent-blue bg-accent-blue text-white'
                  : 'border-border-light hover:border-gray-300'
              )}
            >
              {config.name}
            </button>
          ))}
        </div>
      </div>
      
      {/* 评分筛选 */}
      <div>
        <h4 className="text-sm font-medium text-soft-black mb-3">最低评分</h4>
        <div className="flex items-center space-x-2">
          {[0, 3, 4, 4.5].map((rating) => (
            <button
              key={rating}
              onClick={() => handleFilterChange('rating',
                filters.rating === rating ? undefined : rating
              )}
              className={cn(
                'px-3 py-2 rounded-lg border transition-colors text-sm',
                filters.rating === rating
                  ? 'border-accent-blue bg-accent-blue text-white'
                  : 'border-border-light hover:border-gray-300'
              )}
            >
              {rating === 0 ? '全部' : `${rating}+`}
            </button>
          ))}
        </div>
      </div>
      
      {/* 价格筛选 */}
      <div>
        <h4 className="text-sm font-medium text-soft-black mb-3">价格</h4>
        <div className="space-y-3">
          <label className="flex items-center space-x-2">
            <input
              type="radio"
              name="price"
              checked={filters.isFree === undefined}
              onChange={() => handleFilterChange('isFree', undefined)}
              className="text-accent-blue focus:ring-accent-blue"
            />
            <span className="text-sm">全部</span>
          </label>
          
          <label className="flex items-center space-x-2">
            <input
              type="radio"
              name="price"
              checked={filters.isFree === true}
              onChange={() => handleFilterChange('isFree', true)}
              className="text-accent-blue focus:ring-accent-blue"
            />
            <span className="text-sm">免费</span>
          </label>
          
          <label className="flex items-center space-x-2">
            <input
              type="radio"
              name="price"
              checked={filters.isFree === false}
              onChange={() => handleFilterChange('isFree', false)}
              className="text-accent-blue focus:ring-accent-blue"
            />
            <span className="text-sm">付费</span>
          </label>
          
          {filters.isFree === false && (
            <div className="ml-6 space-y-2">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-text-secondary">价格范围:</label>
                <input
                  type="number"
                  placeholder="最低"
                  className="w-20 px-2 py-1 border border-border-light rounded text-sm"
                  value={filters.price?.min || ''}
                  onChange={(e) => handleFilterChange('price', {
                    ...filters.price,
                    min: e.target.value ? parseFloat(e.target.value) : undefined
                  })}
                />
                <span className="text-text-secondary">-</span>
                <input
                  type="number"
                  placeholder="最高"
                  className="w-20 px-2 py-1 border border-border-light rounded text-sm"
                  value={filters.price?.max || ''}
                  onChange={(e) => handleFilterChange('price', {
                    ...filters.price,
                    max: e.target.value ? parseFloat(e.target.value) : undefined
                  })}
                />
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* 时长筛选 */}
      <div>
        <h4 className="text-sm font-medium text-soft-black mb-3">预计时长</h4>
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: '30分钟以内', value: { max: 30 } },
            { label: '30分钟-2小时', value: { min: 30, max: 120 } },
            { label: '2-8小时', value: { min: 120, max: 480 } },
            { label: '8小时以上', value: { min: 480 } }
          ].map((timeRange) => (
            <button
              key={timeRange.label}
              onClick={() => handleFilterChange('estimatedTime',
                JSON.stringify(filters.estimatedTime) === JSON.stringify(timeRange.value)
                  ? undefined
                  : timeRange.value
              )}
              className={cn(
                'px-3 py-2 rounded-lg border transition-colors text-sm text-left',
                JSON.stringify(filters.estimatedTime) === JSON.stringify(timeRange.value)
                  ? 'border-accent-blue bg-accent-blue/10'
                  : 'border-border-light hover:border-gray-300'
              )}
            >
              {timeRange.label}
            </button>
          ))}
        </div>
      </div>
      
      {/* 操作按钮 */}
      <div className="flex items-center justify-between pt-4 border-t border-border-light">
        <Button
          variant="ghost"
          size="sm"
          onClick={clearFilters}
        >
          清除所有筛选
        </Button>
        
        <Button
          onClick={() => {
            // 关闭过滤器面板
            // 这里可以通过回调通知父组件
          }}
        >
          应用筛选
        </Button>
      </div>
    </div>
  );
};

SearchFilter.displayName = 'SearchFilter';