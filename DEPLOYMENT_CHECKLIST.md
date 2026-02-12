# 发票管理系统 - 部署清单

## 📦 已生成的部署文件

### 🎯 一键安装文件

| 文件名 | 用途 | 使用方法 |
|--------|------|----------|
| **install.sh** | 一键安装脚本 | `./install.sh` |
| **package.sh** | 打包脚本 | `./package.sh` |

### 🐳 Docker 部署文件

| 文件名 | 用途 | 使用方法 |
|--------|------|----------|
| **Dockerfile** | Docker 镜像配置 | `docker-compose build` |
| **docker-compose.yml** | Docker Compose 配置 | `docker-compose up -d` |
| **deploy-docker.sh** | Docker 部署脚本 | `./deploy-docker.sh` |

### 💻 常规部署文件

| 文件名 | 用途 | 使用方法 |
|--------|------|----------|
| **deploy.sh** | 常规部署脚本 | `./deploy.sh` |

### 📚 文档文件

| 文件名 | 内容 |
|--------|------|
| **README_DEPLOY.md** | 详细部署指南 |
| **DEPLOYMENT_CHECKLIST.md** | 本文件 |

---

## 🚀 快速开始（三种方式）

### 方式一：一键安装（最简单）

```bash
# 1. 赋予执行权限
chmod +x install.sh

# 2. 运行安装脚本
./install.sh

# 3. 按提示选择安装方式
```

### 方式二：Docker 部署（推荐）

```bash
# 1. 赋予执行权限
chmod +x deploy-docker.sh

# 2. 启动服务
./deploy-docker.sh start

# 3. 访问 http://localhost:5000
```

### 方式三：常规部署

```bash
# 1. 确保已安装 Node.js 18+
node --version

# 2. 赋予执行权限
chmod +x deploy.sh

# 3. 安装并启动
./deploy.sh install
./deploy.sh start

# 4. 访问 http://localhost:5000
```

---

## 📋 安装前检查清单

### Docker 部署检查

- [ ] 已安装 Docker 20.10+
- [ ] 已安装 Docker Compose 1.29+
- [ ] Docker 服务正在运行
- [ ] 端口 5000 未被占用

### 常规部署检查

- [ ] 已安装 Node.js 18+
- [ ] 已安装 pnpm 包管理器
- [ ] 端口 5000 未被占用
- [ ] 有足够的磁盘空间（至少 300MB）

---

## 🔧 部署脚本功能对比

| 功能 | install.sh | deploy-docker.sh | deploy.sh |
|------|-----------|-----------------|-----------|
| 自动检测环境 | ✅ | ❌ | ❌ |
| Docker 部署 | ✅ | ✅ | ❌ |
| 常规部署 | ✅ | ❌ | ✅ |
| 交互式菜单 | ✅ | ✅ | ✅ |
| 启动/停止/重启 | ❌ | ✅ | ✅ |
| 查看日志 | ❌ | ✅ | ✅ |
| 环境检测 | ✅ | ❌ | ❌ |

---

## 📦 打包发布

如需创建可发布的安装包：

```bash
# 运行打包脚本
./package.sh

# 生成文件: invoice-system-v1.0.0-YYYYMMDD_HHMMSS.tar.gz
```

打包后分发：

```bash
# 1. 发送 tar.gz 文件到目标服务器
scp invoice-system-v1.0.0-*.tar.gz user@server:/path/

# 2. 在目标服务器上解压
tar -xzf invoice-system-v1.0.0-*.tar.gz

# 3. 进入目录
cd invoice-system

# 4. 运行安装
./install.sh
```

---

## 🛠 管理命令

### Docker 部署

```bash
# 启动
./deploy-docker.sh start

# 停止
./deploy-docker.sh stop

# 重启
./deploy-docker.sh restart

# 查看日志
./deploy-docker.sh logs

# 交互式菜单
./deploy-docker.sh
```

### 常规部署

```bash
# 安装
./deploy.sh install

# 启动
./deploy.sh start

# 停止
./deploy.sh stop

# 重启
./deploy.sh restart

# 查看状态
./deploy.sh status

# 查看日志
./deploy.sh logs

# 交互式菜单
./deploy.sh
```

---

## 🔍 故障排查

### 1. 端口占用

```bash
# 查找占用 5000 端口的进程
lsof -i :5000

# 或
ss -tuln | grep 5000
```

### 2. Docker 服务未启动

```bash
# 启动 Docker
sudo systemctl start docker

# 设置开机自启
sudo systemctl enable docker
```

### 3. 权限问题

```bash
# 赋予脚本执行权限
chmod +x *.sh

# 修复文件所有权
sudo chown -R $USER:$USER /opt/invoice-system
```

### 4. 查看详细日志

```bash
# Docker
docker-compose logs -f

# 常规部署
tail -f /opt/invoice-system/logs/app.log
```

---

## ✅ 部署验证清单

部署完成后，验证以下内容：

- [ ] 服务成功启动
- [ ] 可以访问 http://localhost:5000
- [ ] 登录页面正常显示
- [ ] 可以使用默认账户登录（admin / admin123）
- [ ] 发票列表页面正常
- [ ] 可以创建新发票
- [ ] 可以添加客户
- [ ] 数据持久化正常

---

## 🔄 更新流程

### Docker 更新

```bash
# 1. 拉取最新代码
git pull

# 2. 重新构建
docker-compose build

# 3. 重启服务
docker-compose up -d
```

### 常规部署更新

```bash
# 1. 拉取最新代码
git pull

# 2. 更新依赖
pnpm install

# 3. 重新构建
npm run build

# 4. 重启服务
./deploy.sh restart
```

---

## 📞 技术支持

- 详细文档: `README_DEPLOY.md`
- 项目 Issues: [GitHub Issues](https://github.com/your-repo/issues)

---

## 📝 默认配置

| 配置项 | 默认值 | 说明 |
|--------|--------|------|
| 端口 | 5000 | 应用监听端口 |
| 管理员账号 | admin | 默认管理员用户名 |
| 管理员密码 | admin123 | 默认管理员密码 |
| 数据存储 | LocalStorage | 浏览器本地存储 |

**⚠️ 重要**: 首次登录后请立即修改默认密码！

---

**最后更新**: 2026-02-12
**版本**: 1.0.0
