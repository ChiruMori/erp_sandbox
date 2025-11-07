# 🚀 ERP Demo 部署验证清单

## 部署前检查

### 环境要求
- [ ] Docker 已安装并运行
- [ ] docker-compose 已安装
- [ ] 端口 8080 未被占用
- [ ] 项目已构建 (`dist` 目录存在)

### 快速检查命令
```bash
# 检查 Docker
docker --version

# 检查 docker-compose
docker-compose --version

# 检查端口占用 (Windows)
netstat -an | findstr :8080

# 检查端口占用 (Linux/Mac)
lsof -i :8080
```

## 部署步骤

### 方式 1: 使用部署脚本 (推荐)
```bash
# Windows
deploy.bat

# Linux/Mac
chmod +x deploy.sh
./deploy.sh
```

### 方式 2: 手动部署
```bash
# 1. 构建项目
pnpm build

# 2. 构建镜像
docker build -t erp-demo:latest .

# 3. 启动服务
docker-compose up -d
```

## 部署后验证

### 服务状态检查
- [ ] 容器正常运行: `docker-compose ps`
- [ ] 健康检查通过: `curl http://localhost:8080/health`
- [ ] 应用正常访问: 打开 http://localhost:8080

### 功能验证
- [ ] 首页 Dashboard 正常显示
- [ ] 左侧导航菜单正常
- [ ] 业务模块跳转正常 (需求、生产、人力资源等)
- [ ] 活动模块可以访问
- [ ] 通知系统可以点击
- [ ] 论坛模块正常 (团队/市场/课程)
- [ ] 决策页面数据刷新功能正常
- [ ] 结果页面数据刷新功能正常

### 性能检查
- [ ] 页面加载速度正常 (< 3秒)
- [ ] 静态资源正确缓存
- [ ] Gzip 压缩生效

## 演示准备

### PM 演示要点
1. **修复的问题说明**:
   - ✅ 活动模块已完成，支持历史查看和筛选
   - ✅ 通知系统已实现，显示未读数量
   - ✅ 论坛功能已开发，支持三种类型
   - ✅ 决策模块结构已纠正，符合业务需求
   - ✅ 数据交互功能已添加，便于后续后端集成

2. **新功能展示**:
   - 业务模块导航 (8个核心模块)
   - 活动历史时间线
   - 通知弹窗系统
   - 三类论坛 (团队/市场/课程)
   - 数据刷新模拟

3. **技术亮点**:
   - React 19 + TypeScript
   - Ant Design 5.28 UI 框架
   - Docker 容器化部署
   - Nginx 高性能服务
   - 完整的 SPA 路由支持

### 常用演示数据
- 回合数: R01-R06 (6个回合)
- 决策模块: 8个业务模块
- 活动类型: 决策提交、系统通知、成果发布
- 论坛: 已有示例帖子和回复

## 故障排除

### 常见问题
1. **端口冲突**: 修改 docker-compose.yml 中的端口映射
2. **构建失败**: 检查 dist 目录是否存在
3. **容器无法启动**: 查看日志 `docker-compose logs`
4. **页面 404**: 检查 nginx 配置中的 try_files 设置

### 紧急重启
```bash
# 完全重置
docker-compose down
docker rmi erp-demo:latest
docker build -t erp-demo:latest .
docker-compose up -d
```

---

**✅ 完成以上检查后，您的 ERP Demo 就可以交付给 PM 进行验收了！**

**📱 演示地址: http://localhost:8080**