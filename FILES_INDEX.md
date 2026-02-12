# 📁 文件索引

本索引帮助您快速找到需要的部署文件。

## 🎯 入门文件

| 文件 | 说明 | 优先级 |
|------|------|--------|
| [QUICKSTART.md](QUICKSTART.md) | 5分钟快速开始指南 | ⭐⭐⭐ |
| [install.sh](install.sh) | 一键安装脚本 | ⭐⭐⭐ |

## 📚 文档文件

| 文件 | 说明 |
|------|------|
| [README.md](README.md) | 项目说明文档 |
| [README_DEPLOY.md](README_DEPLOY.md) | 详细部署指南 |
| [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md) | 部署清单和验证 |
| [FILES_INDEX.md](FILES_INDEX.md) | 本文件 |

## 🐳 Docker 部署

| 文件 | 说明 |
|------|------|
| [Dockerfile](Dockerfile) | Docker 镜像配置 |
| [docker-compose.yml](docker-compose.yml) | Docker Compose 配置 |
| [deploy-docker.sh](deploy-docker.sh) | Docker 部署脚本 |

## 💻 常规部署

| 文件 | 说明 |
|------|------|
| [deploy.sh](deploy.sh) | 常规部署脚本 |

## 📦 打包工具

| 文件 | 说明 |
|------|------|
| [package.sh](package.sh) | 创建安装包脚本 |

## 🗂️ 项目结构

```
invoice-system/
├── 📚 文档
│   ├── README.md                    # 项目说明
│   ├── QUICKSTART.md                # 快速开始
│   ├── README_DEPLOY.md             # 部署指南
│   ├── DEPLOYMENT_CHECKLIST.md      # 部署清单
│   └── FILES_INDEX.md               # 文件索引（本文件）
│
├── 🚀 部署脚本
│   ├── install.sh                   # 一键安装
│   ├── deploy.sh                    # 常规部署
│   ├── deploy-docker.sh             # Docker 部署
│   └── package.sh                   # 打包工具
│
├── 🐳 Docker
│   ├── Dockerfile                   # 镜像配置
│   └── docker-compose.yml           # 服务配置
│
├── 💻 源代码
│   ├── src/                         # 源代码目录
│   ├── package.json                 # 项目配置
│   ├── tsconfig.json                # TypeScript 配置
│   ├── next.config.js               # Next.js 配置
│   └── .coze                        # Coze 配置
│
└── 🏗️ 构建
    ├── .next/                       # 构建输出
    └── node_modules/                # 依赖包
```

## 🎯 使用场景

### 场景 1: 新手快速开始

1. 阅读 `QUICKSTART.md`
2. 运行 `./install.sh`
3. 按提示完成安装

### 场景 2: Docker 用户

1. 阅读 `README_DEPLOY.md` 的 Docker 部分
2. 运行 `./deploy-docker.sh start`
3. 访问应用

### 场景 3: 常规部署

1. 阅读 `README_DEPLOY.md` 的常规部署部分
2. 运行 `./deploy.sh install`
3. 运行 `./deploy.sh start`

### 场景 4: 打包分发

1. 运行 `./package.sh`
2. 分发生成的 tar.gz 文件
3. 接收方解压后运行 `./install.sh`

### 场景 5: 验证部署

1. 查看 `DEPLOYMENT_CHECKLIST.md`
2. 按清单逐项检查
3. 确保所有功能正常

## 🔍 按功能查找

### 安装相关
- [install.sh](install.sh) - 一键安装
- [deploy.sh](deploy.sh) - 常规部署
- [deploy-docker.sh](deploy-docker.sh) - Docker 部署
- [QUICKSTART.md](QUICKSTART.md) - 快速开始

### 配置相关
- [Dockerfile](Dockerfile) - Docker 配置
- [docker-compose.yml](docker-compose.yml) - 服务配置
- [.coze](.coze) - 项目配置

### 管理相关
- [deploy.sh](deploy.sh) - 服务管理
- [deploy-docker.sh](deploy-docker.sh) - 服务管理

### 文档相关
- [README.md](README.md) - 项目说明
- [README_DEPLOY.md](README_DEPLOY.md) - 部署指南
- [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md) - 部署清单
- [QUICKSTART.md](QUICKSTART.md) - 快速开始

### 打包相关
- [package.sh](package.sh) - 打包工具

---

**需要帮助？** 请查看对应的文档文件或运行 `./install.sh` 获取交互式帮助。
