// The Way (一道) - 头部导航组件

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { ROUTES } from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import { 
  Menu, 
  X, 
  Plus, 
  Search, 
  User, 
  Settings,
  BookOpen,
  Home
} from 'lucide-react';

export const Header: React.FC = () => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const navigationItems = [
    {
      name: '首页',
      href: ROUTES.HOME,
      icon: Home,
      description: '返回主页'
    },
    {
      name: '创建流程',
      href: ROUTES.CREATE,
      icon: Plus,
      description: '创建新的流程'
    },
    {
      name: '流程市场',
      href: ROUTES.MARKET,
      icon: Search,
      description: '浏览和搜索流程'
    },
    {
      name: '我的流程',
      href: ROUTES.FLOW,
      icon: BookOpen,
      description: '查看已创建的流程'
    }
  ];
  
  const isActive = (href: string) => {
    if (href === ROUTES.HOME) {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };
  
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-sm border-b border-border-light">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href={ROUTES.HOME} className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-accent-blue rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">道</span>
            </div>
            <span className="text-xl font-medium text-soft-black">The Way</span>
          </Link>
          
          {/* 桌面导航 */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                  isActive(item.href)
                    ? 'bg-accent-blue text-white'
                    : 'text-text-secondary hover:text-soft-black hover:bg-gray-100'
                )}
                title={item.description}
              >
                <div className="flex items-center space-x-2">
                  <item.icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </div>
              </Link>
            ))}
          </nav>
          
          {/* 右侧操作区域 */}
          <div className="flex items-center space-x-2">
            {/* 搜索框 */}
            <div className="hidden lg:block">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
                <input
                  type="text"
                  placeholder="搜索流程..."
                  className="pl-10 pr-4 py-2 w-64 bg-gray-100 border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-blue/20 focus:border-accent-blue focus:bg-white transition-all"
                />
              </div>
            </div>
            
            {/* 用户菜单 */}
            <div className="hidden md:flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                className="!p-2"
                title="用户设置"
              >
                <User className="w-5 h-5" />
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                className="!p-2"
                title="系统设置"
              >
                <Settings className="w-5 h-5" />
              </Button>
            </div>
            
            {/* 移动端菜单按钮 */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="打开菜单"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-soft-black" />
              ) : (
                <Menu className="w-6 h-6 text-soft-black" />
              )}
            </button>
          </div>
        </div>
        
        {/* 移动端菜单 */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border-light animate-fade-in">
            <nav className="space-y-2">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    'flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors',
                    isActive(item.href)
                      ? 'bg-accent-blue text-white'
                      : 'text-text-secondary hover:text-soft-black hover:bg-gray-100'
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                  <span className="text-xs opacity-75 ml-auto">{item.description}</span>
                </Link>
              ))}
            </nav>
            
            {/* 移动端搜索 */}
            <div className="mt-4 pt-4 border-t border-border-light">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
                <input
                  type="text"
                  placeholder="搜索流程..."
                  className="w-full pl-10 pr-4 py-3 bg-gray-100 border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-blue/20 focus:border-accent-blue focus:bg-white transition-all"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      // 处理搜索
                      setIsMobileMenuOpen(false);
                    }
                  }}
                />
              </div>
            </div>
            
            {/* 移动端用户操作 */}
            <div className="mt-4 pt-4 border-t border-border-light flex space-x-2">
              <Button
                variant="ghost"
                className="flex-1"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <User className="w-5 h-5 mr-2" />
                用户中心
              </Button>
              
              <Button
                variant="ghost"
                className="flex-1"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Settings className="w-5 h-5 mr-2" />
                设置
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

Header.displayName = 'Header';