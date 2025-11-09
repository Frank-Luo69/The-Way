// The Way (一道) - AI 助手功能

import { SmartSuggestion } from './types';

// AI 助手接口
export interface AIAssistant {
  // 为步骤生成智能建议
  generateStepSuggestions(stepTitle: string, stepDescription: string): Promise<SmartSuggestion[]>;
  
  // 检查流程健康度
  analyzeFlowHealth(steps: Array<{title: string, description: string}>): Promise<{
    issues: string[];
    suggestions: string[];
  }>;
  
  // 生成标签和难度评估
  generateMetadata(flowTitle: string, flowDescription: string, steps: Array<{title: string, description: string}>): Promise<{
    tags: string[];
    difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
    estimatedTime: number;
  }>;
  
  // 搜索相关资源
  searchRelatedResources(query: string): Promise<Array<{
    title: string;
    url: string;
    description: string;
    type: 'documentation' | 'tutorial' | 'video' | 'tool';
  }>>;
}

// 模拟 AI 助手实现
export class MockAIAssistant implements AIAssistant {
  async generateStepSuggestions(stepTitle: string, stepDescription: string): Promise<SmartSuggestion[]> {
    // 模拟延迟
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const suggestions: SmartSuggestion[] = [];
    
    // 基于关键词生成建议
    const keywords = [
      '安装', '配置', '设置', '创建', '生成', '测试', '部署', '优化'
    ];
    
    const hasKeyword = keywords.some(keyword => 
      stepTitle.includes(keyword) || stepDescription.includes(keyword)
    );
    
    if (hasKeyword) {
      suggestions.push({
        type: 'tip',
        title: '执行前检查',
        content: '在开始此步骤前，请确保您已经完成了所有前置条件，并准备好所需的工具和环境。',
        source: 'AI 助手'
      });
    }
    
    if (stepDescription.includes('AI') || stepDescription.includes('人工智能')) {
      suggestions.push({
        type: 'resource',
        title: '推荐AI工具',
        content: '推荐使用 ChatGPT、GitHub Copilot 或 Claude 来辅助完成此步骤。',
        source: 'AI 助手',
        action: {
          label: '了解更多',
          onClick: () => {
            window.open('https://openai.com', '_blank');
          }
        }
      });
    }
    
    if (stepTitle.includes('测试') || stepDescription.includes('测试')) {
      suggestions.push({
        type: 'warning',
        title: '测试注意事项',
        content: '请确保在测试环境中进行测试，避免影响生产环境。建议先进行单元测试，再进行集成测试。',
        source: 'AI 助手'
      });
    }
    
    if (stepTitle.includes('配置') || stepDescription.includes('配置')) {
      suggestions.push({
        type: 'optimization',
        title: '配置优化建议',
        content: '建议将配置文件版本控制，并使用环境变量来管理敏感信息。考虑使用配置管理工具来简化部署。',
        source: 'AI 助手'
      });
    }
    
    return suggestions;
  }
  
  async analyzeFlowHealth(steps: Array<{title: string, description: string}>): Promise<{
    issues: string[];
    suggestions: string[];
  }> {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const issues: string[] = [];
    const suggestions: string[] = [];
    
    // 检查步骤顺序逻辑
    const stepKeywords = steps.map((step, index) => ({
      index,
      keywords: this.extractKeywords(step.title + ' ' + step.description)
    }));
    
    // 检查是否有前置条件缺失
    const hasSetupStep = steps.some(step => 
      step.title.includes('安装') || 
      step.title.includes('配置') ||
      step.title.includes('准备')
    );
    
    if (!hasSetupStep && steps.length > 2) {
      issues.push('缺少环境准备或安装步骤');
      suggestions.push('建议在开头添加环境准备或安装配置步骤');
    }
    
    // 检查是否有测试步骤
    const hasTestStep = steps.some(step => 
      step.title.includes('测试') || 
      step.description.includes('测试')
    );
    
    if (!hasTestStep && steps.length > 3) {
      issues.push('缺少测试验证步骤');
      suggestions.push('建议添加测试步骤来验证功能正确性');
    }
    
    // 检查步骤复杂度
    if (steps.length > 10) {
      suggestions.push('流程较长，考虑将其分解为多个子流程');
    }
    
    if (steps.length < 3) {
      suggestions.push('流程较短，可以增加更多详细步骤');
    }
    
    // 检查重复性
    const titles = steps.map(s => s.title.toLowerCase());
    const hasDuplicates = new Set(titles).size !== titles.length;
    
    if (hasDuplicates) {
      issues.push('存在重复或相似的步骤标题');
      suggestions.push('请检查并合并相似步骤，或使标题更具区分性');
    }
    
    return { issues, suggestions };
  }
  
  async generateMetadata(flowTitle: string, flowDescription: string, steps: Array<{title: string, description: string}>): Promise<{
    tags: string[];
    difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
    estimatedTime: number;
  }> {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    // 基于内容生成标签
    const allText = (flowTitle + ' ' + flowDescription + ' ' + 
      steps.map(s => s.title + ' ' + s.description).join(' ')).toLowerCase();
    
    const tags: string[] = [];
    
    // 技术相关标签
    if (allText.includes('web') || allText.includes('网站')) tags.push('Web开发');
    if (allText.includes('api') || allText.includes('接口')) tags.push('API');
    if (allText.includes('数据库') || allText.includes('database')) tags.push('数据库');
    if (allText.includes('测试') || allText.includes('test')) tags.push('测试');
    if (allText.includes('部署') || allText.includes('deploy')) tags.push('部署');
    if (allText.includes('ai') || allText.includes('人工智能')) tags.push('AI');
    if (allText.includes('git') || allText.includes('版本控制')) tags.push('Git');
    
    // 框架相关
    if (allText.includes('react')) tags.push('React');
    if (allText.includes('vue')) tags.push('Vue');
    if (allText.includes('angular')) tags.push('Angular');
    if (allText.includes('next.js')) tags.push('Next.js');
    if (allText.includes('node')) tags.push('Node.js');
    
    // 语言相关
    if (allText.includes('javascript') || allText.includes('js')) tags.push('JavaScript');
    if (allText.includes('typescript') || allText.includes('ts')) tags.push('TypeScript');
    if (allText.includes('python')) tags.push('Python');
    if (allText.includes('java')) tags.push('Java');
    
    // 限制标签数量
    const uniqueTags = [...new Set(tags)].slice(0, 5);
    
    // 评估难度
    let difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert' = 'intermediate';
    
    const advancedKeywords = [
      '架构', '微服务', '分布式', '高并发', '性能优化',
      '安全', '加密', '认证', '授权', 'devops'
    ];
    
    const expertKeywords = [
      '系统设计', '大规模', '企业级', '复杂系统', '核心算法'
    ];
    
    const hasAdvanced = advancedKeywords.some(keyword => allText.includes(keyword));
    const hasExpert = expertKeywords.some(keyword => allText.includes(keyword));
    
    if (hasExpert) {
      difficulty = 'expert';
    } else if (hasAdvanced) {
      difficulty = 'advanced';
    } else if (steps.length <= 3 && !allText.includes('复杂')) {
      difficulty = 'beginner';
    }
    
    // 估算时间
    let estimatedTime = steps.length * 20; // 默认每个步骤20分钟
    
    // 根据关键词调整时间
    if (allText.includes('安装') || allText.includes('配置')) {
      estimatedTime += 30;
    }
    
    if (allText.includes('测试') || allText.includes('验证')) {
      estimatedTime += 15;
    }
    
    if (allText.includes('部署') || allText.includes('发布')) {
      estimatedTime += 25;
    }
    
    // 限制在合理范围内
    estimatedTime = Math.max(10, Math.min(480, estimatedTime)); // 10分钟到8小时
    
    return {
      tags: uniqueTags,
      difficulty,
      estimatedTime
    };
  }
  
  async searchRelatedResources(query: string): Promise<Array<{
    title: string;
    url: string;
    description: string;
    type: 'documentation' | 'tutorial' | 'video' | 'tool';
  }>> {
    await new Promise(resolve => setTimeout(resolve, 700));
    
    // 模拟搜索结果
    const resources = [
      {
        title: '官方文档',
        url: 'https://docs.example.com',
        description: '最权威的官方文档和API参考',
        type: 'documentation' as const
      },
      {
        title: '入门教程',
        url: 'https://tutorial.example.com',
        description: '详细的入门教程，适合初学者',
        type: 'tutorial' as const
      },
      {
        title: '视频教程',
        url: 'https://video.example.com',
        description: 'YouTube上的高质量视频教程',
        type: 'video' as const
      },
      {
        title: '在线工具',
        url: 'https://tool.example.com',
        description: '实用的在线开发工具',
        type: 'tool' as const
      }
    ];
    
    // 根据查询词返回相关资源
    if (query.includes('react')) {
      return [
        {
          title: 'React 官方文档',
          url: 'https://react.dev',
          description: 'React 官方文档和教程',
          type: 'documentation'
        },
        {
          title: 'React 入门教程',
          url: 'https://reactjs.org/tutorial/tutorial.html',
          description: '官方的井字棋游戏教程',
          type: 'tutorial'
        }
      ];
    }
    
    if (query.includes('next.js')) {
      return [
        {
          title: 'Next.js 文档',
          url: 'https://nextjs.org/docs',
          description: 'Next.js 完整文档',
          type: 'documentation'
        },
        {
          title: 'Next.js 学习课程',
          url: 'https://nextjs.org/learn',
          description: '交互式学习课程',
          type: 'tutorial'
        }
      ];
    }
    
    return resources;
  }
  
  private extractKeywords(text: string): string[] {
    const keywords = [
      '安装', '配置', '设置', '创建', '生成', '测试', '部署', '优化',
      '开发', '设计', '实现', '构建', '运行', '调试', '发布', '维护',
      '数据库', 'API', '接口', '前端', '后端', '全栈', '移动', '桌面',
      '云端', '服务器', '容器', '微服务', '架构', '安全', '性能'
    ];
    
    return keywords.filter(keyword => 
      text.toLowerCase().includes(keyword.toLowerCase())
    );
  }
}

// 创建全局AI助手实例
export const aiAssistant = new MockAIAssistant();

// 使用真实AI服务的助手（预留接口）
export class RealAIAssistant implements AIAssistant {
  private apiKey: string;
  private baseUrl: string;
  
  constructor(apiKey: string, baseUrl: string = 'https://api.openai.com') {
    this.apiKey = apiKey;
    this.baseUrl = baseUrl;
  }
  
  async generateStepSuggestions(stepTitle: string, stepDescription: string): Promise<SmartSuggestion[]> {
    // 这里实现真实的API调用
    throw new Error('Real AI service not implemented yet');
  }
  
  async analyzeFlowHealth(steps: Array<{title: string, description: string}>): Promise<{
    issues: string[];
    suggestions: string[];
  }> {
    throw new Error('Real AI service not implemented yet');
  }
  
  async generateMetadata(flowTitle: string, flowDescription: string, steps: Array<{title: string, description: string}>): Promise<{
    tags: string[];
    difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
    estimatedTime: number;
  }> {
    throw new Error('Real AI service not implemented yet');
  }
  
  async searchRelatedResources(query: string): Promise<Array<{
    title: string;
    url: string;
    description: string;
    type: 'documentation' | 'tutorial' | 'video' | 'tool';
  }>> {
    throw new Error('Real AI service not implemented yet');
  }
}

// 导出类型
export type { AIAssistant };