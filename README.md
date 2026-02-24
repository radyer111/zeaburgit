# 植物管理后台 - Next.js 应用程序

一个用于管理MySQL植物数据库的简单Next.js应用程序，具有完整的CRUD操作功能。

## 功能特性

- **数据库管理**: MySQL数据库，配合Drizzle ORM
- **CRUD操作**: 创建、查询、更新、删除植物信息
- **现代化UI**: 使用Tailwind CSS和Shadcn UI组件构建
- **API路由**: 使用Next.js API路由的RESTful API端点
- **TypeScript**: 完整的TypeScript支持，确保类型安全

## 数据库结构

应用程序使用一个包含以下字段的`plants`表：
- `plant_id`: 主键（自增）
- `plant_name`: 植物名称（必填）
- `plant_description`: 植物描述（可选）
- `plant_image`: 图片URL（可选）
- `plant_price`: 植物价格（必填，小数类型）

## 安装说明

### 1. 克隆并安装依赖

```bash
git clone <repository-url>
cd plants-admin-nextjs
pnpm install
```

### 2. 环境配置

复制示例环境文件并配置您的数据库连接：

```bash
cp .env.example .env
```

使用您的MySQL数据库凭据编辑`.env`：

```env
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=your_username
MYSQL_PASSWORD=your_password
MYSQL_DATABASE=zeabur
```

### 3. 数据库设置

创建您的MySQL数据库并运行迁移：

```bash
# 生成迁移文件（如果架构发生变化）
pnpm db:generate

# 运行数据库迁移
pnpm db:migrate

# 推送数据库
pnpm db:push

# 可选：打开Drizzle Studio进行数据库管理
pnpm db:studio
```

### 4. 开发环境

启动开发服务器：

```bash
pnpm dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000)。

### 5. 生产环境

构建并启动生产服务器：

```bash
pnpm build
pnpm start
```

## 可用脚本

- `pnpm dev` - 启动开发服务器
- `pnpm build` - 构建生产版本
- `pnpm start` - 启动生产服务器
- `pnpm lint` - 运行ESLint
- `pnpm db:generate` - 生成Drizzle迁移文件
- `pnpm db:migrate` - 运行数据库迁移
- `pnpm db:studio` - 打开Drizzle Studio

## API端点

### 植物API

- `GET /api/plants` - 获取所有植物
- `POST /api/plants` - 创建新植物
- `GET /api/plants/[id]` - 获取特定植物
- `PUT /api/plants/[id]` - 更新特定植物
- `DELETE /api/plants/[id]` - 删除特定植物

### 请求/响应示例

#### 创建植物 (POST /api/plants)
```json
{
  "plant_name": "玫瑰",
  "plant_description": "美丽的红玫瑰",
  "plant_image": "https://example.com/rose.jpg",
  "plant_price": "25.99"
}
```

#### 更新植物 (PUT /api/plants/1)
```json
{
  "plant_name": "更新的玫瑰",
  "plant_description": "更新的描述",
  "plant_image": "https://example.com/updated-rose.jpg",
  "plant_price": "29.99"
}
```

## 技术栈

- **框架**: Next.js 15 配合App Router
- **语言**: TypeScript
- **数据库**: MySQL配合Drizzle ORM
- **样式**: Tailwind CSS
- **UI组件**: Shadcn UI
- **图标**: Lucide React

## 项目结构

```
plants-admin-nextjs/
├── app/
│   ├── api/plants/          # API路由
│   ├── globals.css          # 全局样式
│   ├── layout.tsx           # 根布局
│   └── page.tsx             # 首页
├── components/
│   ├── ui/                  # Shadcn UI组件
│   ├── plant-form.tsx       # 植物表单组件
│   └── plants-table.tsx     # 植物表格组件
├── db/
│   └── schema.ts            # 数据库架构
├── drizzle/
│   └── 0000_initial.sql     # 数据库迁移
├── lib/
│   ├── db.ts                # 数据库连接
│   └── utils.ts             # 工具函数
├── drizzle.config.ts        # Drizzle配置
└── package.json
```

## 贡献指南

1. Fork 仓库
2. 创建功能分支
3. 进行更改
4. 充分测试
5. 提交Pull Request

## 许可证

本项目是开源的，采用[MIT许可证](LICENSE)。