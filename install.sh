#!/bin/bash

# 发票管理系统 - 一键安装脚本
# 自动检测环境并选择最佳安装方式

set -e

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
BOLD='\033[1m'
NC='\033[0m' # No Color

# 打印带颜色的消息
print_banner() {
    echo -e "${CYAN}${BOLD}"
    echo "=============================================="
    echo "    发票管理系统 - 一键安装向导"
    echo "    Invoice Management System"
    echo "=============================================="
    echo -e "${NC}"
}

print_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_step() {
    echo -e "${CYAN}[STEP]${NC} $1"
}

# 检测操作系统
detect_os() {
    if [[ "$OSTYPE" == "linux-gnu"* ]]; then
        OS="linux"
    elif [[ "$OSTYPE" == "darwin"* ]]; then
        OS="macos"
    elif [[ "$OSTYPE" == "msys" ]] || [[ "$OSTYPE" == "cygwin" ]]; then
        OS="windows"
    else
        print_error "不支持的操作系统: $OSTYPE"
        exit 1
    fi
    print_success "检测到操作系统: $OS"
}

# 检查 Docker 是否可用
check_docker() {
    if command -v docker &> /dev/null && command -v docker-compose &> /dev/null; then
        # 测试 Docker 是否正常运行
        if docker info &> /dev/null; then
            DOCKER_AVAILABLE=true
            print_success "Docker 环境可用"
            return 0
        fi
    fi
    DOCKER_AVAILABLE=false
    print_warning "Docker 不可用"
    return 1
}

# 检查 Node.js 是否可用
check_nodejs() {
    if command -v node &> /dev/null; then
        NODE_VERSION=$(node -v | cut -d'v' -f2)
        MAJOR_VERSION=$(echo $NODE_VERSION | cut -d'.' -f1)

        if [ "$MAJOR_VERSION" -ge 18 ]; then
            NODEJS_AVAILABLE=true
            print_success "Node.js $NODE_VERSION 可用"
            return 0
        else
            print_warning "Node.js 版本过低 ($NODE_VERSION)，需要 18 或更高版本"
        fi
    else
        print_warning "Node.js 未安装"
    fi
    NODEJS_AVAILABLE=false
    return 1
}

# 安装 Docker
install_docker() {
    print_info "开始安装 Docker..."

    if [ "$OS" == "linux" ]; then
        # 检测 Linux 发行版
        if [ -f /etc/debian_version ]; then
            print_info "检测到 Debian/Ubuntu 系统"
            print_warning "请手动安装 Docker，参考: https://docs.docker.com/engine/install/ubuntu/"
            return 1
        elif [ -f /etc/redhat-release ]; then
            print_info "检测到 RedHat/CentOS 系统"
            print_warning "请手动安装 Docker，参考: https://docs.docker.com/engine/install/centos/"
            return 1
        else
            print_warning "请手动安装 Docker: https://docs.docker.com/engine/install/"
            return 1
        fi
    elif [ "$OS" == "macos" ]; then
        print_info "请使用 Homebrew 安装 Docker: brew install --cask docker"
        return 1
    else
        print_warning "请访问 https://www.docker.com/products/docker-desktop 下载安装"
        return 1
    fi
}

# 安装 Node.js
install_nodejs() {
    print_info "开始安装 Node.js..."

    if [ "$OS" == "linux" ]; then
        if [ -f /etc/debian_version ]; then
            curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
            sudo apt-get install -y nodejs
        else
            print_warning "请手动安装 Node.js: https://nodejs.org/"
            return 1
        fi
    elif [ "$OS" == "macos" ]; then
        print_info "请使用 Homebrew 安装: brew install node"
        return 1
    else
        print_warning "请访问 https://nodejs.org/ 下载安装"
        return 1
    fi

    # 安装 pnpm
    print_info "安装 pnpm..."
    npm install -g pnpm

    print_success "Node.js 安装完成"
}

# Docker 安装流程
install_with_docker() {
    print_step "使用 Docker 部署..."

    # 检查 Docker
    if [ "$DOCKER_AVAILABLE" = false ]; then
        print_info "Docker 不可用，询问是否安装..."
        read -p "是否安装 Docker? (y/n): " install_docker_choice
        if [ "$install_docker_choice" = "y" ]; then
            install_docker || return 1
        else
            print_warning "跳过 Docker 安装"
            return 1
        fi
    fi

    # 赋予执行权限
    chmod +x deploy-docker.sh

    # 构建镜像
    print_info "构建 Docker 镜像..."
    docker-compose build

    # 启动服务
    print_info "启动服务..."
    docker-compose up -d

    print_success "Docker 部署完成！"
    print_info "访问地址: http://localhost:5000"
    print_info "默认账户: admin / admin123"
}

# 常规安装流程
install_without_docker() {
    print_step "使用常规方式部署..."

    # 检查 Node.js
    if [ "$NODEJS_AVAILABLE" = false ]; then
        print_info "Node.js 不可用，询问是否安装..."
        read -p "是否安装 Node.js? (y/n): " install_nodejs_choice
        if [ "$install_nodejs_choice" = "y" ]; then
            install_nodejs || return 1
        else
            print_error "Node.js 是必需的，安装取消"
            return 1
        fi
    fi

    # 确保安装了 pnpm
    if ! command -v pnpm &> /dev/null; then
        print_info "安装 pnpm..."
        npm install -g pnpm
    fi

    # 赋予执行权限
    chmod +x deploy.sh

    # 执行安装
    print_info "安装应用..."
    ./deploy.sh install

    # 启动服务
    print_info "启动服务..."
    ./deploy.sh start

    print_success "常规部署完成！"
    print_info "访问地址: http://localhost:5000"
    print_info "默认账户: admin / admin123"
}

# 显示安装选项
show_install_options() {
    echo ""
    echo "请选择安装方式:"
    echo ""
    if [ "$DOCKER_AVAILABLE" = true ]; then
        echo -e "${GREEN}1${NC}. Docker 部署 (推荐，简单快速)"
    else
        echo -e "${YELLOW}1${NC}. Docker 部署 (需要安装 Docker)"
    fi

    if [ "$NODEJS_AVAILABLE" = true ]; then
        echo -e "${GREEN}2${NC}. 常规部署 (需要 Node.js)"
    else
        echo -e "${YELLOW}2${NC}. 常规部署 (需要安装 Node.js)"
    fi

    echo "3. 退出"
    echo ""
}

# 主函数
main() {
    print_banner

    print_step "检测系统环境..."
    detect_os

    print_step "检查依赖..."
    check_docker || true
    check_nodejs || true

    echo ""
    echo "检测结果:"
    echo "  - 操作系统: $OS"
    echo "  - Docker: $([ "$DOCKER_AVAILABLE" = true ] && echo "✓ 已安装" || echo "✗ 未安装")"
    echo "  - Node.js: $([ "$NODEJS_AVAILABLE" = true ] && echo "✓ 已安装" || echo "✗ 未安装")"
    echo ""

    # 如果两种方式都可用，让用户选择
    if [ "$DOCKER_AVAILABLE" = true ] && [ "$NODEJS_AVAILABLE" = true ]; then
        show_install_options
        read -p "请选择 [1-3]: " choice

        case $choice in
            1) install_with_docker ;;
            2) install_without_docker ;;
            3) print_info "安装已取消"; exit 0 ;;
            *) print_error "无效选择"; exit 1 ;;
        esac
    # 只有 Docker 可用
    elif [ "$DOCKER_AVAILABLE" = true ]; then
        print_info "推荐使用 Docker 部署"
        read -p "是否继续? (y/n): " confirm
        if [ "$confirm" = "y" ]; then
            install_with_docker
        else
            print_info "安装已取消"
        fi
    # 只有 Node.js 可用
    elif [ "$NODEJS_AVAILABLE" = true ]; then
        print_info "将使用常规方式部署"
        install_without_docker
    # 两者都不可用
    else
        print_warning "未检测到可用的运行环境"
        show_install_options
        read -p "请选择安装方式 [1-3]: " choice

        case $choice in
            1) install_with_docker ;;
            2) install_without_docker ;;
            3) print_info "安装已取消"; exit 0 ;;
            *) print_error "无效选择"; exit 1 ;;
        esac
    fi

    echo ""
    echo -e "${GREEN}${BOLD}============================================${NC}"
    echo -e "${GREEN}${BOLD}        安装完成！${NC}"
    echo -e "${GREEN}${BOLD}============================================${NC}"
    echo ""
    print_info "后续操作:"
    echo "  - 访问应用: http://localhost:5000"
    echo "  - 默认账户: admin / admin123"
    echo "  - 管理命令: ./deploy-docker.sh 或 ./deploy.sh"
    echo "  - 查看文档: README_DEPLOY.md"
    echo ""
}

# 执行主函数
main
