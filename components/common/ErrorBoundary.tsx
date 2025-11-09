// The Way (一道) - 错误边界组件

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null
    };
  }
  
  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error
    };
  }
  
  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    
    // 这里可以发送错误报告到监控服务
    if (process.env.NODE_ENV === 'production') {
      // 发送错误报告
      this.reportError(error, errorInfo);
    }
  }
  
  private reportError(error: Error, errorInfo: ErrorInfo) {
    // 实现错误报告逻辑
    console.log('Reporting error to monitoring service:', {
      error: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack
    });
  }
  
  private resetError = () => {
    this.setState({
      hasError: false,
      error: null
    });
  };
  
  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      
      return (
        <div className="min-h-screen flex items-center justify-center p-4">
          <Card className="max-w-md w-full text-center">
            <div className="text-6xl mb-4">⚠️</div>
            
            <h2 className="text-xl font-medium text-soft-black mb-2">
              出错了
            </h2>
            
            <p className="text-text-secondary mb-6">
              很抱歉，发生了一些错误。请尝试刷新页面或联系支持团队。
            </p>
            
            {process.env.NODE_ENV === 'development' && this.state.error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-left">
                <h4 className="font-medium text-red-800 mb-2">错误详情:</h4>
                <p className="text-sm text-red-700 mb-2">
                  {this.state.error.message}
                </p>
                <pre className="text-xs text-red-600 overflow-auto">
                  {this.state.error.stack}
                </pre>
              </div>
            )}
            
            <div className="flex flex-col sm:flex-row gap-2">
              <Button
                variant="secondary"
                onClick={() => window.location.reload()}
                className="w-full"
              >
                刷新页面
              </Button>
              
              <Button
                onClick={this.resetError}
                className="w-full"
              >
                重试
              </Button>
            </div>
          </Card>
        </div>
      );
    }
    
    return this.props.children;
  }
}

ErrorBoundary.displayName = 'ErrorBoundary';