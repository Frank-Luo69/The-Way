#!/bin/bash

# The Way (一道) - 部署脚本

set -e  # 遇到错误立即退出

echo "🚀 开始部署 The Way 应用..."

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 检查Node.js和npm是否安装
check_requirements() {
    echo "📋 检查系统要求..."
    
    if ! command -v node &> /dev/null; then
        echo -e "${RED}❌ Node.js 未安装，请先安装 Node.js (>= 18.0.0)${NC}"
        exit 1
    fi
    
    if ! command -v npm &> /dev/null; then
        echo -e "${RED}❌ npm 未安装，请先安装 npm (>= 9.0.0)${NC}"
        exit 1
    fi
    
    # 检查 Node.js 版本
    NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_VERSION" -lt 18 ]; then
        echo -e "${YELLOW}⚠️  警告: Node.js 版本过低，建议使用 Node.js 18 或更高版本${NC}"
    fi
    
    echo -e "${GREEN}✅ 系统要求检查通过${NC}"
}

# 安装依赖
install_dependencies() {
    echo "📦 安装依赖..."
    npm install
    
    if [ $? -ne 0 ]; then
        echo -e "${RED}❌ 依赖安装失败${NC}"
        exit 1
    fi
    
    echo -e "${GREEN}✅ 依赖安装完成${NC}"
}

# 创建环境变量文件
setup_env() {
    if [ ! -f ".env.local" ]; then
        echo "⚙️  创建环境变量文件..."
        
        if [ -f "env.example" ]; then
            cp env.example .env.local
            echo -e "${GREEN}✅ 环境变量文件已从 env.example 创建${NC}"
        else
            cat > .env.local << EOF
# 数据库配置
DATABASE_URL="postgresql://username:password@localhost:5432/the_way?schema=public"

# NextAuth 配置
# 生成密钥: openssl rand -base64 32
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"

# 应用环境
NODE_ENV="development"
EOF
            echo -e "${GREEN}✅ 环境变量文件已创建${NC}"
        fi
        
        echo -e "${YELLOW}⚠️  请编辑 .env.local 文件并配置必要的环境变量${NC}"
        read -p "按 Enter 键继续..."
    else
        echo -e "${GREEN}✅ 环境变量文件已存在${NC}"
    fi
}

# 设置数据库
setup_database() {
    echo "🗄️  设置数据库..."
    
    # 检查是否使用 Docker Compose
    if command -v docker-compose &> /dev/null && [ -f "docker-compose.yml" ]; then
        read -p "是否使用 Docker Compose 启动 PostgreSQL? (y/n) " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            echo "🐳 启动 PostgreSQL 容器..."
            docker-compose up -d postgres
            echo "⏳ 等待数据库就绪..."
            sleep 5
        fi
    fi
    
    # 生成 Prisma Client
    echo "🔧 生成 Prisma Client..."
    npx prisma generate
    
    if [ $? -ne 0 ]; then
        echo -e "${RED}❌ Prisma Client 生成失败${NC}"
        exit 1
    fi
    
    # 运行数据库迁移
    read -p "是否运行数据库迁移? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        echo "🔄 运行数据库迁移..."
        npx prisma migrate dev
        
        if [ $? -ne 0 ]; then
            echo -e "${YELLOW}⚠️  数据库迁移失败，请检查数据库连接${NC}"
        else
            echo -e "${GREEN}✅ 数据库迁移完成${NC}"
        fi
    fi
}

# 构建应用
build_app() {
    echo "🏗️  构建应用..."
    npm run build
    
    if [ $? -ne 0 ]; then
        echo -e "${RED}❌ 构建失败${NC}"
        exit 1
    fi
    
    echo -e "${GREEN}✅ 构建完成${NC}"
}

# 启动应用
start_app() {
    echo "🚀 启动应用..."
    echo -e "${GREEN}应用将在 http://localhost:3000 上运行${NC}"
    echo -e "${YELLOW}按 Ctrl+C 停止应用${NC}"
    echo ""
    
    npm run start
}

# 主函数
main() {
    # 解析命令行参数
    SKIP_BUILD=false
    SKIP_DB=false
    PRODUCTION=false
    
    while [[ $# -gt 0 ]]; do
        case $1 in
            --skip-build)
                SKIP_BUILD=true
                shift
                ;;
            --skip-db)
                SKIP_DB=true
                shift
                ;;
            --production)
                PRODUCTION=true
                shift
                ;;
            *)
                echo "未知参数: $1"
                exit 1
                ;;
        esac
    done
    
    check_requirements
    install_dependencies
    setup_env
    
    if [ "$SKIP_DB" = false ]; then
        setup_database
    fi
    
    if [ "$SKIP_BUILD" = false ]; then
        build_app
    fi
    
    if [ "$PRODUCTION" = true ]; then
        start_app
    else
        echo -e "${GREEN}✅ 部署准备完成！${NC}"
        echo ""
        echo "运行以下命令启动应用:"
        echo "  开发模式: npm run dev"
        echo "  生产模式: npm start"
    fi
}

# 运行主函数
main "$@"