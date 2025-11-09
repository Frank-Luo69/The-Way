// The Way (一道) - 主页

import React from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ROUTES, CATEGORY_CONFIG } from '@/lib/constants';
import { ArrowRight, Plus, Search, BookOpen, Zap, Users } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-warm-white">
      {/* 英雄区域 */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-100 opacity-50" />
        <div className="relative max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-medium text-soft-black mb-6">
            <span className="gradient-text">The Way</span>
            <br />
            <span className="text-3xl md:text-4xl text-text-secondary">一道</span>
          </h1>
          
          <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
            极简步骤引擎 + 流程知识市场
            <br />
            让复杂任务变得简单，让经验得以传承
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link href={ROUTES.CREATE}>
              <Button size="lg" className="w-full sm:w-auto">
                <Plus className="w-5 h-5 mr-2" />
                创建流程
              </Button>
            </Link>
            
            <Link href={ROUTES.MARKET}>
              <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                <Search className="w-5 h-5 mr-2" />
                探索市场
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* 特性介绍 */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-soft-black mb-4">为什么选择一道？</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              我们相信，最好的学习方式就是"按图索骥"。一道将复杂任务分解为简单步骤，
              让每个人都能轻松完成专业级的工作。
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <div className="w-16 h-16 bg-accent-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-accent-blue" />
              </div>
              <h3 className="text-xl font-medium text-soft-black mb-2">一页一步</h3>
              <p className="text-text-secondary">
                强制分页设计，让你专注当前步骤，避免认知过载，提高执行效率。
              </p>
            </Card>
            
            <Card className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-medium text-soft-black mb-2">智能辅助</h3>
              <p className="text-text-secondary">
                AI驱动的智能建议，自动检测潜在错误，提供优化建议和相关资源。
              </p>
            </Card>
            
            <Card className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-medium text-soft-black mb-2">知识共享</h3>
              <p className="text-text-secondary">
                流程模板市场，让专家经验得以传播，让新手快速上手专业任务。
              </p>
            </Card>
          </div>
        </div>
      </section>
      
      {/* 热门分类 */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-soft-black mb-4">热门分类</h2>
            <p className="text-text-secondary">
              从开发到生活，从学习到健康，找到适合你的流程
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(CATEGORY_CONFIG).map(([key, config]) => (
              <Link
                key={key}
                href={`${ROUTES.MARKET}?category=${key}`}
                className="group"
              >
                <Card className="text-center hover:shadow-lg transition-all duration-200">
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                    {config.icon}
                  </div>
                  <h3 className="font-medium text-soft-black mb-1">{config.name}</h3>
                  <p className="text-sm text-text-secondary">{config.description}</p>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      {/* 使用场景 */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-soft-black mb-4">谁在使用一道？</h2>
            <p className="text-text-secondary">
              无论是专业人士还是日常用户，一道都能为你提供价值
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <h3 className="font-medium text-soft-black mb-2">👨‍💻 开发者</h3>
              <p className="text-sm text-text-secondary mb-3">
                使用AI开发应用、配置开发环境、部署项目的标准化流程
              </p>
              <ul className="text-xs text-text-secondary space-y-1">
                <li>• 快速搭建开发环境</li>
                <li>• 标准化部署流程</li>
                <li>• AI辅助编程指南</li>
              </ul>
            </Card>
            
            <Card>
              <h3 className="font-medium text-soft-black mb-2">🎨 设计师</h3>
              <p className="text-sm text-text-secondary mb-3">
                从需求分析到最终交付的设计流程管理
              </p>
              <ul className="text-xs text-text-secondary space-y-1">
                <li>• 设计思维流程</li>
                <li>• 用户研究步骤</li>
                <li>• 设计系统构建</li>
              </ul>
            </Card>
            
            <Card>
              <h3 className="font-medium text-soft-black mb-2">📚 学习者</h3>
              <p className="text-sm text-text-secondary mb-3">
                系统化的学习路径，从入门到精通的完整指南
              </p>
              <ul className="text-xs text-text-secondary space-y-1">
                <li>• 技能学习路径</li>
                <li>• 考试备考计划</li>
                <li>• 知识体系构建</li>
              </ul>
            </Card>
            
            <Card>
              <h3 className="font-medium text-soft-black mb-2">🏠 生活达人</h3>
              <p className="text-sm text-text-secondary mb-3">
                烹饪、健身、理财等生活技能的标准化流程
              </p>
              <ul className="text-xs text-text-secondary space-y-1">
                <li>• 健康生活方式</li>
                <li>• 家居整理技巧</li>
                <li>• 个人成长计划</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>
      
      {/* CTA区域 */}
      <section className="py-16 px-4 bg-soft-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-medium mb-4">准备开始了吗？</h2>
          <p className="text-xl text-gray-300 mb-8">
            创建你的第一个流程，或者探索市场中的精彩模板
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link href={ROUTES.CREATE}>
              <Button size="lg" variant="primary" className="bg-white text-soft-black hover:bg-gray-100">
                <Plus className="w-5 h-5 mr-2" />
                免费创建流程
              </Button>
            </Link>
            
            <Link href={ROUTES.MARKET}>
              <Button size="lg" variant="ghost" className="text-white hover:bg-white/10 border-white/20">
                <Search className="w-5 h-5 mr-2" />
                浏览模板市场
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* 页脚 */}
      <footer className="py-8 px-4 border-t border-border-light">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-text-secondary text-sm">
            © 2024 The Way (一道). 让复杂任务变得简单，让经验得以传承.
          </p>
        </div>
      </footer>
    </div>
  );
}