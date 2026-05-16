# AI 算命师 (AI Fortune Teller)

## 🛠 技术栈
- **Frontend**: React 18, Vite, Tailwind CSS (Glassmorphism UI)
- **Backend**: PHP 8.2 (Native), Apache
- **Database**: MySQL 8.0
- **AI Integration**: OpenAI Compatible API (GPT-3.5)

## 🚀 启动指南 (How to Run)
1. 确保 Docker Desktop 已启动。
2. 在项目根目录执行：`docker compose up --build`
3. 等待容器启动完成（首次构建可能需要几分钟）。

## 🔗 服务地址 (Services)
- **Frontend**: http://localhost:3232
- **Backend API**: http://localhost:8232 (内部代理)
- **Database**: 端口 3306 (用户/密码: root/root, 库名: fortune_db)

## ✨ 项目特色
- **全容器化**: 一键启动，无需本地环境依赖。
- **极致美学**: 采用现代深色玻璃拟态风格 (Glassmorphism)，流光渐变背景。
- **真实交互**:
  - 前端 React 表单验证（无原生 Alert）。
  - 后端 PHP 处理 API 转发与 MySQL 存储。
  - 拒绝 Mock 数据，真实调用 GPT 接口，真实写入数据库。
- **工程规范**: 清晰的前后端分离架构，包含 Nginx 反向代理配置。

## 🧪 测试账号
本系统为开放式算命应用，无需登录即可使用。

---

### Docker 容器说明
- `fortune_frontend`: 包含构建后的 React 应用，由 Nginx 托管。
- `fortune_backend`: PHP 环境，集成了 mysqli/pdo/curl 扩展。
- `fortune_db`: MySQL 8.0 数据库，数据持久化存储。
