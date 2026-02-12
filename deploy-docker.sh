#!/bin/bash

# 发票管理系统 - Docker 部署脚本
# 使用方法: ./deploy-docker.sh [start|stop|restart|logs]

set -e

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 打印带颜色的消息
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

# 检查 Docker 是否安装
check_docker() {
    if ! command -v docker &> /dev/null; then
        print_error "Docker 未安装，请先安装 Docker"
        exit 1
    fi

    if ! command -v docker-compose &> /dev/null; then
        print_error "Docker Compose 未安装，请先安装 Docker Compose"
        exit 1
    fi

    print_success "Docker 和 Docker Compose 已安装"
}

# 构建镜像
build_image() {
    print_info "开始构建 Docker 镜像..."
    docker-compose build
    print_success "Docker 镜像构建完成"
}

# 启动服务
start_service() {
    print_info "启动服务..."
    docker-compose up -d
    print_success "服务已启动"
    print_info "访问地址: http://localhost:5000"
}

# 停止服务
stop_service() {
    print_info "停止服务..."
    docker-compose down
    print_success "服务已停止"
}

# 重启服务
restart_service() {
    print_info "重启服务..."
    docker-compose restart
    print_success "服务已重启"
}

# 查看日志
show_logs() {
    print_info "查看服务日志 (按 Ctrl+C 退出)..."
    docker-compose logs -f
}

# 显示菜单
show_menu() {
    echo ""
    echo "================================"
    echo "   发票管理系统 - Docker 部署"
    echo "================================"
    echo "1. 启动服务"
    echo "2. 停止服务"
    echo "3. 重启服务"
    echo "4. 查看日志"
    echo "5. 退出"
    echo "================================"
}

# 主函数
main() {
    local command=${1:-}

    check_docker

    if [ -z "$command" ]; then
        while true; do
            show_menu
            read -p "请选择操作 [1-5]: " choice
            case $choice in
                1) start_service ;;
                2) stop_service ;;
                3) restart_service ;;
                4) show_logs ;;
                5) exit 0 ;;
                *) print_error "无效选择，请重新输入" ;;
            esac
        done
    else
        case $command in
            start) start_service ;;
            stop) stop_service ;;
            restart) restart_service ;;
            logs) show_logs ;;
            *) print_error "无效命令: $command"; exit 1 ;;
        esac
    fi
}

# 执行主函数
main "$@"
