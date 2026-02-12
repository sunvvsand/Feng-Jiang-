#!/bin/bash

# 发票管理系统 - 常规部署脚本
# 使用方法: ./deploy.sh [start|stop|restart|install]

set -e

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 配置
APP_DIR="/opt/invoice-system"
PORT=5000
PID_FILE="$APP_DIR/app.pid"
LOG_FILE="$APP_DIR/logs/app.log"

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

# 检查 Node.js 是否安装
check_nodejs() {
    if ! command -v node &> /dev/null; then
        print_error "Node.js 未安装，请先安装 Node.js 18 或更高版本"
        exit 1
    fi

    if ! command -v pnpm &> /dev/null; then
        print_error "pnpm 未安装，正在安装..."
        npm install -g pnpm
    fi

    print_success "Node.js 和 pnpm 已就绪"
}

# 安装应用
install_app() {
    print_info "开始安装应用..."

    # 创建目录
    sudo mkdir -p "$APP_DIR"
    sudo mkdir -p "$APP_DIR/logs"
    sudo chown -R $USER:$USER "$APP_DIR"

    # 复制文件
    print_info "复制应用文件..."
    cp -r . "$APP_DIR/"

    # 安装依赖
    print_info "安装依赖..."
    cd "$APP_DIR"
    pnpm install --frozen-lockfile

    # 构建应用
    print_info "构建应用..."
    npm run build

    print_success "应用安装完成"
    print_info "安装目录: $APP_DIR"
}

# 启动服务
start_service() {
    if [ -f "$PID_FILE" ]; then
        PID=$(cat "$PID_FILE")
        if ps -p $PID > /dev/null 2>&1; then
            print_warning "服务已经在运行中 (PID: $PID)"
            return
        else
            rm -f "$PID_FILE"
        fi
    fi

    print_info "启动服务..."
    cd "$APP_DIR"
    nohup npm start > "$LOG_FILE" 2>&1 &
    echo $! > "$PID_FILE"

    sleep 2

    if [ -f "$PID_FILE" ]; then
        print_success "服务已启动 (PID: $(cat $PID_FILE))"
        print_info "访问地址: http://localhost:$PORT"
        print_info "日志文件: $LOG_FILE"
    else
        print_error "服务启动失败"
        exit 1
    fi
}

# 停止服务
stop_service() {
    if [ ! -f "$PID_FILE" ]; then
        print_warning "服务未运行"
        return
    fi

    PID=$(cat "$PID_FILE")
    print_info "停止服务 (PID: $PID)..."

    if ps -p $PID > /dev/null 2>&1; then
        kill $PID
        sleep 2

        # 如果进程还在，强制杀死
        if ps -p $PID > /dev/null 2>&1; then
            print_warning "强制终止服务..."
            kill -9 $PID
        fi
    fi

    rm -f "$PID_FILE"
    print_success "服务已停止"
}

# 重启服务
restart_service() {
    print_info "重启服务..."
    stop_service
    sleep 1
    start_service
}

# 查看状态
show_status() {
    if [ -f "$PID_FILE" ]; then
        PID=$(cat "$PID_FILE")
        if ps -p $PID > /dev/null 2>&1; then
            print_success "服务正在运行 (PID: $PID)"
            print_info "访问地址: http://localhost:$PORT"
            return
        fi
    fi
    print_warning "服务未运行"
}

# 显示菜单
show_menu() {
    echo ""
    echo "================================"
    echo "   发票管理系统 - 部署管理"
    echo "================================"
    echo "1. 安装应用"
    echo "2. 启动服务"
    echo "3. 停止服务"
    echo "4. 重启服务"
    echo "5. 查看状态"
    echo "6. 查看日志"
    echo "7. 退出"
    echo "================================"
}

# 查看日志
show_logs() {
    if [ -f "$LOG_FILE" ]; then
        tail -f "$LOG_FILE"
    else
        print_error "日志文件不存在"
    fi
}

# 主函数
main() {
    local command=${1:-}

    check_nodejs

    if [ -z "$command" ]; then
        while true; do
            show_menu
            read -p "请选择操作 [1-7]: " choice
            case $choice in
                1) install_app ;;
                2) start_service ;;
                3) stop_service ;;
                4) restart_service ;;
                5) show_status ;;
                6) show_logs ;;
                7) exit 0 ;;
                *) print_error "无效选择，请重新输入" ;;
            esac
        done
    else
        case $command in
            install) install_app ;;
            start) start_service ;;
            stop) stop_service ;;
            restart) restart_service ;;
            status) show_status ;;
            logs) show_logs ;;
            *) print_error "无效命令: $command"; exit 1 ;;
        esac
    fi
}

# 执行主函数
main "$@"
