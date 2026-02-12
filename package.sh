#!/bin/bash

# 发票管理系统 - 打包脚本
# 生成可部署的安装包

set -e

# 颜色定义
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m'

PACKAGE_NAME="invoice-system"
VERSION="1.0.0"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
PACKAGE_FILE="${PACKAGE_NAME}-v${VERSION}-${TIMESTAMP}.tar.gz"

print_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

# 创建临时目录
TEMP_DIR=$(mktemp -d)

print_info "开始打包应用..."
print_info "包名: $PACKAGE_FILE"

# 创建目录结构
mkdir -p "$TEMP_DIR/$PACKAGE_NAME"

# 复制必要文件
print_info "复制项目文件..."

# 源代码
cp -r src "$TEMP_DIR/$PACKAGE_NAME/"
cp package.json "$TEMP_DIR/$PACKAGE_NAME/"
cp pnpm-lock.yaml "$TEMP_DIR/$PACKAGE_NAME/"
cp tsconfig.json "$TEMP_DIR/$PACKAGE_NAME/"
cp next.config.* "$TEMP_DIR/$PACKAGE_NAME/" 2>/dev/null || true
cp tailwind.config.* "$TEMP_DIR/$PACKAGE_NAME/" 2>/dev/null || true
cp postcss.config.* "$TEMP_DIR/$PACKAGE_NAME/" 2>/dev/null || true
cp .eslintrc.json "$TEMP_DIR/$PACKAGE_NAME/" 2>/dev/null || true
cp .babelrc "$TEMP_DIR/$PACKAGE_NAME/" 2>/dev/null || true

# 配置文件
cp .coze "$TEMP_DIR/$PACKAGE_NAME/"

# 部署相关
cp Dockerfile "$TEMP_DIR/$PACKAGE_NAME/"
cp docker-compose.yml "$TEMP_DIR/$PACKAGE_NAME/"
cp deploy.sh "$TEMP_DIR/$PACKAGE_NAME/"
cp deploy-docker.sh "$TEMP_DIR/$PACKAGE_NAME/"
cp install.sh "$TEMP_DIR/$PACKAGE_NAME/"
cp package.sh "$TEMP_DIR/$PACKAGE_NAME/"

# 文档
cp README_DEPLOY.md "$TEMP_DIR/$PACKAGE_NAME/"
cp README.md "$TEMP_DIR/$PACKAGE_NAME/" 2>/dev/null || true

# 赋予执行权限
chmod +x "$TEMP_DIR/$PACKAGE_NAME/deploy.sh"
chmod +x "$TEMP_DIR/$PACKAGE_NAME/deploy-docker.sh"
chmod +x "$TEMP_DIR/$PACKAGE_NAME/install.sh"
chmod +x "$TEMP_DIR/$PACKAGE_NAME/package.sh"

# 创建构建目录
mkdir -p "$TEMP_DIR/$PACKAGE_NAME/.next"

# 运行构建
print_info "构建应用..."
cd "$TEMP_DIR/$PACKAGE_NAME"
pnpm install --frozen-lockfile
npm run build
cd - > /dev/null

# 创建安装包
print_info "创建安装包..."
cd "$TEMP_DIR"
tar -czf "$PACKAGE_FILE" "$PACKAGE_NAME"
cd - > /dev/null

# 移动到当前目录
mv "$TEMP_DIR/$PACKAGE_FILE" ./

# 清理临时目录
rm -rf "$TEMP_DIR"

print_success "打包完成！"
print_info "安装包: $PACKAGE_FILE"
print_info "大小: $(du -h "$PACKAGE_FILE" | cut -f1)"

print_info ""
print_info "使用方法:"
print_info "  1. 解压: tar -xzf $PACKAGE_FILE"
print_info "  2. 进入目录: cd $PACKAGE_NAME"
print_info "  3. 运行安装: ./install.sh"
print_info ""
