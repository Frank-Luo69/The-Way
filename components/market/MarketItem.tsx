// The Way (一道) - 市场项目组件

import React from 'react';
import { cn } from '@/lib/utils';
import { MarketFlow } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Star, Eye, ShoppingCart, Heart, Clock, User } from 'lucide-react';
import { formatTime } from '@/lib/utils';
import { CATEGORY_CONFIG, DIFFICULTY_CONFIG } from '@/lib/constants';

export interface MarketItemProps {
  flow: MarketFlow;
  layoutMode?: 'grid' | 'list';
  onPreview: (flow: MarketFlow) => void;
  onPurchase?: (id: string) => void;
  onRate?: (id: string, rating: number) => void;
  onFavorite?: (id: string) => void;
  showPrice?: boolean;
}

export const MarketItem: React.FC<MarketItemProps> = ({
  flow,
  layoutMode = 'grid',
  onPreview,
  onPurchase,
  onRate,
  onFavorite,
  showPrice = true
}) => {
  const categoryConfig = CATEGORY_CONFIG[flow.category as keyof typeof CATEGORY_CONFIG];
  const difficultyConfig = DIFFICULTY_CONFIG[flow.difficulty as keyof typeof DIFFICULTY_CONFIG];
  
  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={cn(
              'w-4 h-4',
              star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
            )}
          />
        ))}
      </div>
    );
  };
  
  const gridLayout = (
    <Card
      hoverable
      className="h-full flex flex-col"
      onClick={() => onPreview(flow)}
    >
      {/* 头部 */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-medium text-soft-black mb-1 line-clamp-2">
            {flow.title}
          </h3>
          <p className="text-sm text-text-secondary line-clamp-2">
            {flow.description}
          </p>
        </div>
        
        {showPrice && flow.price && (
          <div className="ml-3 text-right">
            <div className="text-lg font-bold text-accent-blue">
              ¥{flow.price}
            </div>
            {flow.isPurchased && (
              <div className="text-xs text-green-600">已购买</div>
            )}
          </div>
        )}
        
        {showPrice && !flow.price && (
          <div className="ml-3">
            <div className="text-sm font-medium text-green-600">免费</div>
          </div>
        )}
      </div>
      
      {/* 元信息 */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <span className="flex items-center space-x-1">
            {categoryConfig?.icon}
            <span>{categoryConfig?.name}</span>
          </span>
          
          <span>•</span>
          
          <span>{difficultyConfig?.name}</span>
          
          <span>•</span>
          
          <span className="flex items-center space-x-1">
            <Clock className="w-3 h-3" />
            <span>{formatTime(flow.estimatedTime)}</span>
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {renderStars(flow.rating || 0)}
            <span className="text-sm text-text-secondary">
              ({flow.ratingCount})
            </span>
          </div>
          
          <span className="text-sm text-text-secondary">
            {flow.usageCount} 次使用
          </span>
        </div>
      </div>
      
      {/* 标签 */}
      {flow.tags.length > 0 && (
        <div className="mb-4">
          <div className="flex flex-wrap gap-1">
            {flow.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
            {flow.tags.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                +{flow.tags.length - 3}
              </span>
            )}
          </div>
        </div>
      )}
      
      {/* 作者信息 */}
      <div className="flex items-center space-x-2 mb-4">
        <div className="w-6 h-6 bg-gray-200 rounded-full overflow-hidden">
          <img
            src={flow.author.avatar}
            alt={flow.author.name}
            className="w-full h-full object-cover"
          />
        </div>
        <span className="text-sm text-text-secondary">{flow.author.name}</span>
      </div>
      
      {/* 操作按钮 */}
      <div className="mt-auto flex items-center space-x-2">
        <Button
          variant="secondary"
          size="sm"
          className="flex-1"
          onClick={(e) => {
            e.stopPropagation();
            onPreview(flow);
          }}
        >
          <Eye className="w-4 h-4 mr-1" />
          预览
        </Button>
        
        {flow.price && !flow.isPurchased ? (
          <Button
            size="sm"
            className="flex-1"
            onClick={(e) => {
              e.stopPropagation();
              onPurchase?.(flow.id);
            }}
          >
            <ShoppingCart className="w-4 h-4 mr-1" />
            购买
          </Button>
        ) : (
          <Button
            size="sm"
            className="flex-1"
            onClick={(e) => {
              e.stopPropagation();
              // 跳转到执行页面
              window.location.href = `/flow/${flow.id}`;
            }}
          >
            开始执行
          </Button>
        )}
        
        <Button
          variant="ghost"
          size="sm"
          className="!p-2"
          onClick={(e) => {
            e.stopPropagation();
            onFavorite?.(flow.id);
          }}
        >
          <Heart
            className={cn(
              'w-4 h-4',
              flow.isFavorite ? 'text-red-500 fill-current' : 'text-gray-400'
            )}
          />
        </Button>
      </div>
    </Card>
  );
  
  const listLayout = (
    <Card
      hoverable
      className="flex items-center space-x-4 p-4"
      onClick={() => onPreview(flow)}
    >
      {/* 图标 */}
      <div className="flex-shrink-0 w-12 h-12 bg-accent-blue/10 rounded-lg flex items-center justify-center text-2xl">
        {categoryConfig?.icon}
      </div>
      
      {/* 内容 */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-medium text-soft-black truncate">
            {flow.title}
          </h3>
          
          {showPrice && flow.price && (
            <div className="ml-3 text-right flex-shrink-0">
              <div className="text-lg font-bold text-accent-blue">
                ¥{flow.price}
              </div>
              {flow.isPurchased && (
                <div className="text-xs text-green-600">已购买</div>
              )}
            </div>
          )}
          
          {showPrice && !flow.price && (
            <div className="ml-3 flex-shrink-0">
              <div className="text-sm font-medium text-green-600">免费</div>
            </div>
          )}
        </div>
        
        <p className="text-sm text-text-secondary mb-3 line-clamp-2">
          {flow.description}
        </p>
        
        <div className="flex items-center space-x-4 text-sm text-text-secondary">
          <span className="flex items-center space-x-1">
            <User className="w-4 h-4" />
            <span>{flow.author.name}</span>
          </span>
          
          <span className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>{formatTime(flow.estimatedTime)}</span>
          </span>
          
          <span>{difficultyConfig?.name}</span>
          
          <div className="flex items-center space-x-1">
            {renderStars(flow.rating || 0)}
            <span>({flow.ratingCount})</span>
          </div>
          
          <span>{flow.usageCount} 次使用</span>
        </div>
        
        {flow.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {flow.tags.slice(0, 5).map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
      
      {/* 操作按钮 */}
      <div className="flex-shrink-0 flex items-center space-x-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            onPreview(flow);
          }}
        >
          <Eye className="w-4 h-4 mr-1" />
          预览
        </Button>
        
        {flow.price && !flow.isPurchased ? (
          <Button
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onPurchase?.(flow.id);
            }}
          >
            <ShoppingCart className="w-4 h-4 mr-1" />
            购买
          </Button>
        ) : (
          <Button
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              window.location.href = `/flow/${flow.id}`;
            }}
          >
            执行
          </Button>
        )}
        
        <Button
          variant="ghost"
          size="sm"
          className="!p-2"
          onClick={(e) => {
            e.stopPropagation();
            onFavorite?.(flow.id);
          }}
        >
          <Heart
            className={cn(
              'w-4 h-4',
              flow.isFavorite ? 'text-red-500 fill-current' : 'text-gray-400'
            )}
          />
        </Button>
      </div>
    </Card>
  );
  
  return layoutMode === 'grid' ? gridLayout : listLayout;
};

MarketItem.displayName = 'MarketItem';