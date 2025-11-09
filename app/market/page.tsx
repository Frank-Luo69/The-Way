// The Way (一道) - 流程市场页面

import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Loading } from '@/components/ui/Loading';
import { Modal } from '@/components/ui/Modal';
import { MarketItem } from '@/components/market/MarketItem';
import { SearchFilter } from '@/components/market/SearchFilter';
import { FilterOptions, MarketFlow } from '@/lib/types';
import { 
  CATEGORY_CONFIG, 
  DIFFICULTY_CONFIG,
  ROUTES,
  DEFAULT_FILTERS
} from '@/lib/constants';
import { Search, Filter, Grid, List, X } from 'lucide-react';

// 布局模式
type LayoutMode = 'grid' | 'list';

export default function MarketPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  // 状态管理
  const [flows, setFlows] = useState<MarketFlow[]>([]);
  const [filteredFlows, setFilteredFlows] = useState<MarketFlow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterOptions>(DEFAULT_FILTERS);
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFlow, setSelectedFlow] = useState<MarketFlow | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  
  // 从URL参数初始化状态
  useEffect(() => {
    const query = searchParams.get('q') || '';
    const category = searchParams.get('category') || '';
    const difficulty = searchParams.get('difficulty') || '';
    
    setSearchQuery(query);
    setFilters({
      ...DEFAULT_FILTERS,
      category: category as any,
      difficulty: difficulty as any
    });
  }, [searchParams]);
  
  // 加载市场数据
  useEffect(() => {
    loadMarketData();
  }, [filters, page]);
  
  // 搜索过滤
  useEffect(() => {
    filterFlows();
  }, [flows, searchQuery]);
  
  // 加载市场数据
  const loadMarketData = async () => {
    try {
      setIsLoading(true);
      
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 模拟数据
      const mockFlows: MarketFlow[] = [
        {
          id: 'flow-1',
          title: '使用AI开发Web应用',
          description: '从零开始使用AI工具开发一个现代化的Web应用程序，包含完整的开发流程和最佳实践。',
          category: 'development',
          difficulty: 'intermediate',
          estimatedTime: 180,
          isPublic: true,
          isPublished: true,
          price: 29.99,
          rating: 4.8,
          ratingCount: 156,
          usageCount: 1243,
          tags: ['AI', 'Web开发', 'Next.js', 'TypeScript'],
          author: {
            id: 'user-1',
            name: '技术专家',
            email: 'expert@example.com',
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=expert'
          },
          createdAt: new Date('2024-01-15'),
          updatedAt: new Date('2024-01-20'),
          version: 1,
          isPurchased: false,
          isFavorite: false
        },
        {
          id: 'flow-2',
          title: '制作完美的手冲咖啡',
          description: '学习专业的手冲咖啡制作技巧，从选豆到冲泡的完整流程。',
          category: 'life',
          difficulty: 'beginner',
          estimatedTime: 25,
          isPublic: true,
          isPublished: true,
          price: 0,
          rating: 4.6,
          ratingCount: 89,
          usageCount: 567,
          tags: ['咖啡', '手冲', '生活技能', '饮品'],
          author: {
            id: 'user-2',
            name: '咖啡师小王',
            email: 'barista@example.com',
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=barista'
          },
          createdAt: new Date('2024-02-01'),
          updatedAt: new Date('2024-02-05'),
          version: 1,
          isPurchased: true,
          isFavorite: true
        },
        {
          id: 'flow-3',
          title: '30天健身挑战计划',
          description: '科学设计的30天健身计划，适合初学者的全身训练方案。',
          category: 'health',
          difficulty: 'beginner',
          estimatedTime: 45,
          isPublic: true,
          isPublished: true,
          price: 19.99,
          rating: 4.7,
          ratingCount: 234,
          usageCount: 892,
          tags: ['健身', '训练', '健康', '挑战'],
          author: {
            id: 'user-3',
            name: '健身教练',
            email: 'fitness@example.com',
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=fitness'
          },
          createdAt: new Date('2024-01-20'),
          updatedAt: new Date('2024-01-25'),
          version: 2,
          isPurchased: false,
          isFavorite: false
        },
        {
          id: 'flow-4',
          title: 'UI/UX设计完整流程',
          description: '从产品需求到最终交付的UI/UX设计全流程指南。',
          category: 'design',
          difficulty: 'advanced',
          estimatedTime: 240,
          isPublic: true,
          isPublished: true,
          price: 49.99,
          rating: 4.9,
          ratingCount: 312,
          usageCount: 1456,
          tags: ['UI设计', 'UX设计', '产品设计', '用户体验'],
          author: {
            id: 'user-4',
            name: '设计师小李',
            email: 'designer@example.com',
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=designer'
          },
          createdAt: new Date('2024-01-10'),
          updatedAt: new Date('2024-01-18'),
          version: 1,
          isPurchased: true,
          isFavorite: false
        },
        {
          id: 'flow-5',
          title: '个人理财规划指南',
          description: '从预算制定到投资配置的完整个人理财规划流程。',
          category: 'business',
          difficulty: 'intermediate',
          estimatedTime: 120,
          isPublic: true,
          isPublished: true,
          price: 39.99,
          rating: 4.5,
          ratingCount: 178,
          usageCount: 634,
          tags: ['理财', '投资', '财务规划', '个人管理'],
          author: {
            id: 'user-5',
            name: '理财顾问',
            email: 'finance@example.com',
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=finance'
          },
          createdAt: new Date('2024-02-05'),
          updatedAt: new Date('2024-02-10'),
          version: 1,
          isPurchased: false,
          isFavorite: true
        }
      ];
      
      setFlows(mockFlows);
      setFilteredFlows(mockFlows);
      setHasMore(false);
    } catch (error) {
      console.error('加载市场数据失败:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  // 过滤流程
  const filterFlows = useCallback(() => {
    let filtered = [...flows];
    
    // 搜索过滤
    if (searchQuery) {
      filtered = filtered.filter(flow =>
        flow.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        flow.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        flow.tags.some((tag: string) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    
    // 分类过滤
    if (filters.category) {
      filtered = filtered.filter(flow => flow.category === filters.category);
    }
    
    // 难度过滤
    if (filters.difficulty) {
      filtered = filtered.filter(flow => flow.difficulty === filters.difficulty);
    }
    
    // 评分过滤
    if (filters.rating) {
      filtered = filtered.filter(flow => (flow.rating || 0) >= filters.rating!);
    }
    
    // 价格过滤
    if (filters.price) {
      if (filters.isFree) {
        filtered = filtered.filter(flow => !flow.price);
      } else {
        filtered = filtered.filter(flow => {
          if (!flow.price) return false;
          
          const price = flow.price;
          const { min, max } = filters.price!;
          
          if (min && price < min) return false;
          if (max && price > max) return false;
          
          return true;
        });
      }
    }
    
    setFilteredFlows(filtered);
  }, [flows, searchQuery, filters]);
  
  // 处理搜索
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    
    // 更新URL
    const newSearchParams = new URLSearchParams(searchParams);
    if (query) {
      newSearchParams.set('q', query);
    } else {
      newSearchParams.delete('q');
    }
    router.replace(`?${newSearchParams.toString()}`);
  };
  
  // 处理过滤器变化
  const handleFiltersChange = (newFilters: FilterOptions) => {
    setFilters(newFilters);
    
    // 更新URL
    const newSearchParams = new URLSearchParams(searchParams);
    
    if (newFilters.category) {
      newSearchParams.set('category', newFilters.category);
    } else {
      newSearchParams.delete('category');
    }
    
    if (newFilters.difficulty) {
      newSearchParams.set('difficulty', newFilters.difficulty);
    } else {
      newSearchParams.delete('difficulty');
    }
    
    router.replace(`?${newSearchParams.toString()}`);
  };
  
  // 处理流程预览
  const handlePreview = (flow: MarketFlow) => {
    setSelectedFlow(flow);
  };
  
  // 处理购买
  const handlePurchase = async (flowId: string) => {
    try {
      // 模拟购买流程
      console.log('购买流程:', flowId);
      alert('购买成功！');
    } catch (error) {
      console.error('购买失败:', error);
      alert('购买失败，请重试');
    }
  };
  
  // 处理评分
  const handleRate = async (flowId: string, rating: number) => {
    try {
      // 模拟评分
      console.log('评分:', flowId, rating);
      alert('评分成功！');
    } catch (error) {
      console.error('评分失败:', error);
      alert('评分失败，请重试');
    }
  };
  
  // 渲染加载状态
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading size="lg" text="加载市场中..." />
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-warm-white py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* 头部 */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-medium text-soft-black mb-2">流程市场</h1>
              <p className="text-text-secondary">
                发现高质量的流程模板，让复杂任务变得简单
              </p>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant={layoutMode === 'grid' ? 'primary' : 'ghost'}
                size="sm"
                onClick={() => setLayoutMode('grid')}
                title="网格视图"
              >
                <Grid className="w-4 h-4" />
              </Button>
              
              <Button
                variant={layoutMode === 'list' ? 'primary' : 'ghost'}
                size="sm"
                onClick={() => setLayoutMode('list')}
                title="列表视图"
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          {/* 搜索和过滤器 */}
          <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
              <Input
                type="text"
                placeholder="搜索流程、标签或作者..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Button
              variant="secondary"
              onClick={() => setShowFilters(!showFilters)}
              className="w-full md:w-auto"
            >
              <Filter className="w-4 h-4 mr-2" />
              过滤器
              {Object.values(filters).some(v => v !== undefined && v !== '') && (
                <span className="ml-2 px-2 py-1 bg-accent-blue text-white text-xs rounded-full">
                  活跃
                </span>
              )}
            </Button>
          </div>
          
          {/* 过滤器面板 */}
          {showFilters && (
            <Card className="mb-6 animate-fade-in">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-soft-black">筛选条件</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowFilters(false)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              
              <SearchFilter
                filters={filters}
                onFiltersChange={handleFiltersChange}
              />
            </Card>
          )}
        </div>
        
        {/* 结果统计 */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-text-secondary">
            找到 {filteredFlows.length} 个流程
          </p>
          
          {filteredFlows.length > 0 && (
            <div className="flex items-center space-x-2 text-sm text-text-secondary">
              <span>排序:</span>
              <select className="bg-white border border-border-light rounded px-2 py-1">
                <option value="newest">最新发布</option>
                <option value="popular">最多使用</option>
                <option value="rating">最高评分</option>
                <option value="price-low">价格从低到高</option>
                <option value="price-high">价格从高到低</option>
              </select>
            </div>
          )}
        </div>
        
        {/* 流程列表 */}
        {filteredFlows.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-medium text-soft-black mb-2">没有找到匹配的流程</h3>
            <p className="text-text-secondary mb-4">
              尝试调整搜索条件或浏览其他分类
            </p>
            <Button
              variant="secondary"
              onClick={() => {
                setSearchQuery('');
                setFilters(DEFAULT_FILTERS);
              }}
            >
              清除筛选条件
            </Button>
          </div>
        ) : (
          <div className={cn(
            layoutMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-4'
          )}>
            {filteredFlows.map((flow) => (
              <MarketItem
                key={flow.id}
                flow={flow}
                layoutMode={layoutMode}
                onPreview={() => handlePreview(flow)}
                onPurchase={() => handlePurchase(flow.id)}
                onRate={(rating) => handleRate(flow.id, rating)}
              />
            ))}
          </div>
        )}
        
        {/* 加载更多 */}
        {hasMore && (
          <div className="flex justify-center mt-8">
            <Button
              variant="secondary"
              onClick={() => setPage(page + 1)}
              loading={isLoading}
            >
              加载更多
            </Button>
          </div>
        )}
        
        {/* 流程详情模态框 */}
        {selectedFlow && (
          <Modal
            isOpen={!!selectedFlow}
            onClose={() => setSelectedFlow(null)}
            title={selectedFlow.title}
            size="lg"
          >
            <div className="space-y-4">
              <p className="text-text-secondary">{selectedFlow.description}</p>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-text-secondary">分类:</span>
                  <span className="ml-2 font-medium">
                    {CATEGORY_CONFIG[selectedFlow.category as keyof typeof CATEGORY_CONFIG]?.name}
                  </span>
                </div>
                
                <div>
                  <span className="text-text-secondary">难度:</span>
                  <span className="ml-2 font-medium">
                    {DIFFICULTY_CONFIG[selectedFlow.difficulty as keyof typeof DIFFICULTY_CONFIG]?.name}
                  </span>
                </div>
                
                <div>
                  <span className="text-text-secondary">时长:</span>
                  <span className="ml-2 font-medium">{selectedFlow.estimatedTime}分钟</span>
                </div>
                
                <div>
                  <span className="text-text-secondary">评分:</span>
                  <span className="ml-2 font-medium">{selectedFlow.rating} ({selectedFlow.ratingCount})</span>
                </div>
              </div>
              
              {selectedFlow.tags.length > 0 && (
                <div>
                  <span className="text-text-secondary text-sm">标签:</span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedFlow.tags.map((tag) => (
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
              
              <div className="flex items-center space-x-2 pt-4 border-t border-border-light">
                <Button
                  onClick={() => {
                    if (selectedFlow.price && !selectedFlow.isPurchased) {
                      handlePurchase(selectedFlow.id);
                    } else {
                      router.push(`${ROUTES.FLOW}/${selectedFlow.id}`);
                    }
                  }}
                >
                  {selectedFlow.price && !selectedFlow.isPurchased
                    ? `购买 ¥${selectedFlow.price}`
                    : '开始执行'
                  }
                </Button>
                
                <Button
                  variant="ghost"
                  onClick={() => setSelectedFlow(null)}
                >
                  关闭
                </Button>
              </div>
            </div>
          </Modal>
        )}
      </div>
    </div>
  );
}