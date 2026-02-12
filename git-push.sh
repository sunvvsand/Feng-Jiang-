#!/bin/bash

# Git 推送助手脚本
# 帮助你快速推送代码到远程仓库

set -e

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
BOLD='\033[1m'
NC='\033[0m'

print_banner() {
    echo -e "${CYAN}${BOLD}"
    echo "========================================"
    echo "    Git 推送助手"
    echo "========================================"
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

# 检查 Git 状态
check_git_status() {
    print_info "检查 Git 状态..."
    if git diff --quiet && git diff --cached --quiet; then
        print_success "工作区干净，没有未提交的更改"
    else
        print_warning "检测到未提交的更改"
        git status --short
        echo ""
    fi
}

# 检查远程仓库
check_remote() {
    print_info "检查远程仓库配置..."

    if git remote get-url origin &> /dev/null; then
        REMOTE_URL=$(git remote get-url origin)
        print_success "已配置远程仓库: $REMOTE_URL"
        return 0
    else
        print_warning "未配置远程仓库"
        return 1
    fi
}

# 添加远程仓库
add_remote() {
    echo ""
    echo "请选择远程仓库类型:"
    echo "1. GitHub"
    echo "2. GitLab"
    echo "3. Gitee (码云)"
    echo "4. 自定义"
    echo ""
    read -p "请选择 [1-4]: " choice

    case $choice in
        1)
            read -p "请输入 GitHub 用户名: " username
            read -p "请输入仓库名称: " repo_name
            remote_url="https://github.com/${username}/${repo_name}.git"
            ;;
        2)
            read -p "请输入 GitLab 用户名: " username
            read -p "请输入仓库名称: " repo_name
            remote_url="https://gitlab.com/${username}/${repo_name}.git"
            ;;
        3)
            read -p "请输入 Gitee 用户名: " username
            read -p "请输入仓库名称: " repo_name
            remote_url="https://gitee.com/${username}/${repo_name}.git"
            ;;
        4)
            read -p "请输入远程仓库 URL: " remote_url
            ;;
        *)
            print_error "无效选择"
            return 1
            ;;
    esac

    git remote add origin "$remote_url"
    print_success "已添加远程仓库: $remote_url"
}

# 推送到远程仓库
push_to_remote() {
    print_info "推送到远程仓库..."

    if git push -u origin main 2>&1; then
        print_success "推送成功！"
    else
        print_error "推送失败"
        echo ""
        echo "可能的原因:"
        echo "1. 认证失败 - 请检查用户名和密码"
        echo "2. 远程仓库已存在内容 - 尝试强制推送: git push -u origin main --force"
        echo "3. 网络问题 - 请检查网络连接"
        echo ""
        return 1
    fi
}

# 主菜单
show_menu() {
    echo ""
    echo "请选择操作:"
    echo "1. 查看当前状态"
    echo "2. 添加远程仓库"
    echo "3. 推送到远程仓库"
    echo "4. 完整流程（添加并推送）"
    echo "5. 查看推送指南"
    echo "6. 退出"
    echo ""
}

# 完整流程
full_process() {
    echo ""
    print_info "开始完整推送流程..."

    # 检查状态
    check_git_status
    echo ""

    # 添加远程仓库
    if ! check_remote; then
        add_remote
    fi
    echo ""

    # 推送
    push_to_remote
}

# 主函数
main() {
    print_banner

    # 检查 Git 仓库
    if ! git rev-parse --git-dir > /dev/null 2>&1; then
        print_error "当前目录不是 Git 仓库"
        exit 1
    fi

    # 交互式菜单
    while true; do
        show_menu
        read -p "请选择 [1-6]: " choice

        case $choice in
            1)
                check_git_status
                check_remote
                ;;
            2)
                add_remote
                ;;
            3)
                if ! check_remote; then
                    print_warning "请先添加远程仓库"
                else
                    push_to_remote
                fi
                ;;
            4)
                full_process
                ;;
            5)
                cat GIT_PUSH_GUIDE.md
                ;;
            6)
                print_info "再见！"
                exit 0
                ;;
            *)
                print_error "无效选择"
                ;;
        esac
    done
}

# 如果提供了命令行参数
if [ "$1" = "push" ]; then
    if check_remote; then
        push_to_remote
    else
        print_error "未配置远程仓库"
    fi
elif [ "$1" = "status" ]; then
    check_git_status
    check_remote
elif [ "$1" = "add" ]; then
    add_remote
else
    main
fi
