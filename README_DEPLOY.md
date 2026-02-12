# 发票管理系统 - 部署指南

本指南提供了发票管理系统的完整部署说明，包括 Docker 部署和常规部署两种方式。

## 📋 目录

- [系统要求](#系统要求)
- [快速开始](#快速开始)
- [Docker 部署](#docker-部署)
- [常规部署](#常规部署)
- [配置说明](#配置说明)
- [常见问题](#常见问题)
- [更新维护](#更新维护)

---

## 🔧 系统要求

### Docker 部署
- Docker 20.10 或更高版本
- Docker Compose 1.29 或更高版本
- 至少 1GB 可用内存
- 至少 500MB 可用磁盘空间

### 常规部署
- Node.js 18 或更高版本
- pnpm 包管理器
- 至少 512MB 可用内存
- 至少 300MB 可用磁盘空间

---

## 🚀 快速开始

### 方式一：Docker 部署（推荐）

Docker 部署是最简单、最快速的方式，适合大多数场景。

#### 1. 克隆项目

```bash
git clone <repository-url>
cd invoice-system
```

#### 2. 使用部署脚本

```bash
# 赋予执行权限
chmod +x deploy-docker.sh

# 启动服务
./deploy-docker.sh start
```

#### 3. 访问应用

打开浏览器访问: `http://localhost:5000`

#### 默认账户
- **管理员**: admin / admin123

---

### 方式二：常规部署

适合需要更多控制权或没有 Docker 环境的场景。

#### 1. 安装依赖

```bash
# 安装 Node.js (如果未安装)
# Ubuntu/Debian:
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 安装 pnpm
npm install -g pnpm
```

#### 2. 使用部署脚本

```bash
# 赋予执行权限
chmod +x deploy.sh

# 安装应用
./deploy.sh install

# 启动服务
./deploy.sh start
```

#### 3. 访问应用

打开浏览器访问: `http://localhost:5000`

---

## 🐳 Docker 部署详解

### 构建镜像

```bash
docker-compose build
```

### 启动服务

```bash
docker-compose up -d
```

### 查看日志

```bash
docker-compose logs -f
```

### 停止服务

```bash
docker-compose down
```

### 重启服务

```bash
docker-compose restart
```

### 使用部署脚本

```bash
# 交互式菜单
./deploy-docker.sh

# 直接命令
./deploy-docker.sh start
./deploy-docker.sh stop
./deploy-docker.sh restart
./deploy-docker.sh logs
```

---

## 💻 常规部署详解

### 手动安装步骤

#### 1. 创建安装目录

```bash
sudo mkdir -p /opt/invoice-system
sudo chown -R $USER:$USER /opt/invoice-system
```

#### 2. 复制项目文件

```bash
cp -r . /opt/invoice-system/
cd /opt/invoice-system
```

#### 3. 安装依赖

```bash
pnpm install --frozen-lockfile
```

#### 4. 构建生产版本

```bash
npm run build
```

#### 5. 启动服务

```bash
# 开发环境（端口 5000）
coze dev

# 生产环境
npm start
```

### 使用 PM2 进程管理（推荐）

```bash
# 安装 PM2
npm install -g pm2

# 启动应用
pm2 start npm --name invoice-system -- start

# 设置开机自启
pm2 startup
pm2 save

# 查看状态
pm2 status

# 查看日志
pm2 logs invoice-system

# 重启
pm2 restart invoice-system

# 停止
pm2 stop invoice-system
```

### 使用 systemd 服务

创建服务文件 `/etc/systemd/system/invoice-system.service`:

```ini
[Unit]
Description=Invoice Management System
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/opt/invoice-system
ExecStart=/usr/bin/node /opt/invoice-system/.next/standalone/server.js
Restart=always
RestartSec=10
StandardOutput=syslog
StandardError=syslog
SyslogIdentifier=invoice-system

[Install]
WantedBy=multi-user.target
```

启动服务:

```bash
sudo systemctl daemon-reload
sudo systemctl enable invoice-system
sudo systemctl start invoice-system
sudo systemctl status invoice-system
```

---

## ⚙️ 配置说明

### 端口配置

默认端口: `5000`

修改端口方式:

#### Docker 部署

编辑 `docker-compose.yml`:

```yaml
services:
  invoice-system:
    ports:
      - "8080:5000"  # 修改为 8080
```

#### 常规部署

编辑 `.coze` 文件或通过环境变量:

```bash
export PORT=8080
npm start
```

### 环境变量

创建 `.env.local` 文件:

```env
NODE_ENV=production
PORT=5000
```

---

## ❓ 常见问题

### 1. 端口被占用

**错误信息**: `Error: listen EADDRINUSE: address already in use :::5000`

**解决方案**:

```bash
# 查找占用端口的进程
lsof -i :5000

# 杀死进程
kill -9 <PID>

# 或修改配置使用其他端口
```

### 2. Docker 构建失败

**错误信息**: `Failed to build image`

**解决方案**:

```bash
# 清理 Docker 缓存
docker system prune -a

# 重新构建
docker-compose build --no-cache
```

### 3. 权限问题

**错误信息**: `Permission denied`

**解决方案**:

```bash
# 修复文件权限
sudo chown -R $USER:$USER /opt/invoice-system

# 或使用 sudo 运行
sudo ./deploy.sh install
```

### 4. 依赖安装失败

**错误信息**: `npm ERR!` 或 `pnpm ERR!`

**解决方案**:

```bash
# 清理缓存
rm -rf node_modules
rm -f pnpm-lock.yaml

# 重新安装
pnpm install
```

### 5. 服务启动后无法访问

**检查步骤**:

```bash
# 检查服务状态
./deploy.sh status

# 检查端口监听
ss -tuln | grep 5000

# 查看日志
./deploy.sh logs
```

---

## 🔄 更新维护

### Docker 更新

```bash
# 拉取最新代码
git pull

# 重新构建
docker-compose build

# 重启服务
docker-compose up -d
```

### 常规部署更新

```bash
# 拉取最新代码
git pull

# 安装新依赖
pnpm install

# 重新构建
npm run build

# 重启服务
./deploy.sh restart
```

### 数据备份

应用数据存储在浏览器 LocalStorage 中，如需备份:

```bash
# 导出浏览器数据（Chrome/Edge）
# 1. 打开开发者工具 (F12)
# 2. Application > Local Storage
# 3. 右键 > Export as JSON
```

---

## 🔒 安全建议

1. **修改默认密码**: 首次登录后立即修改管理员密码
2. **使用 HTTPS**: 生产环境建议使用反向代理（Nginx/Apache）
3. **限制访问**: 配置防火墙规则
4. **定期备份**: 建议设置自动备份机制
5. **更新依赖**: 定期更新依赖包以修复安全漏洞

---

## 📞 技术支持

遇到问题？请检查:

1. [日志文件](#查看日志)
2. [常见问题](#常见问题)
3. [GitHub Issues](https://github.com/your-repo/issues)

---

## 📄 许可证

本项目采用 MIT 许可证。

---

**祝您使用愉快！** 🎉
