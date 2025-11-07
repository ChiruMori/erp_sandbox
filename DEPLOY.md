# ERP Demo 部署说明

## 📦 Docker 部署

本项目已配置完整的 Docker 部署方案，基于 Nginx 提供高性能的静态文件服务。

### 🚀 快速部署

#### Windows 系统
```bash
# 运行部署脚本
deploy.bat
```

#### Linux/Mac 系统
```bash
# 给脚本添加执行权限
chmod +x deploy.sh

# 运行部署脚本
./deploy.sh
```

#### 手动部署
```bash
# 1. 构建项目
pnpm build

# 2. 构建 Docker 镜像
docker build -t erp-demo:latest .

# 3. 启动服务
docker-compose up -d
```

### 🔗 访问地址

- **应用主页**: http://localhost:8080
- **健康检查**: http://localhost:8080/health

### 📊 服务管理

```bash
# 查看运行状态
docker-compose ps

# 查看日志
docker-compose logs -f erp-frontend

# 停止服务
docker-compose down

# 重启服务
docker-compose restart

# 查看容器资源使用情况
docker stats erp-frontend
```

### 🛠 配置说明

#### Dockerfile
- 基于 `nginx:alpine` 轻量级镜像
- 包含优化的 gzip 压缩配置
- 支持 React Router SPA 路由
- 内置健康检查端点

#### nginx.conf
- **SPA 路由支持**: 所有路由请求都会返回 `index.html`
- **静态资源缓存**: JS/CSS 等静态文件缓存 1 年
- **Gzip 压缩**: 启用多种文件类型压缩
- **安全头设置**: 包含 XSS 防护、内容类型检测等
- **API 代理预留**: 可取消注释启用后端 API 代理

#### docker-compose.yml
- **端口映射**: 容器 80 端口映射到主机 8080
- **健康检查**: 自动检测服务健康状态
- **重启策略**: 除非手动停止否则自动重启
- **网络隔离**: 独立网络环境
- **扩展支持**: 预留后端服务和数据库配置

### 🔧 自定义配置

#### 修改端口
编辑 `docker-compose.yml` 中的端口映射：
```yaml
ports:
  - "3000:80"  # 改为 3000 端口
```

#### 添加环境变量
```yaml
environment:
  - NODE_ENV=production
  - API_BASE_URL=https://api.example.com
```

#### 添加后端服务
取消注释 `docker-compose.yml` 中的后端服务配置，并修改相应参数。

### 🚨 故障排除

#### 常见问题

**1. 端口已被占用**
```bash
# 查看端口使用情况
netstat -an | findstr :8080  # Windows
lsof -i :8080                # Linux/Mac

# 修改端口或停止占用服务
```

**2. Docker 镜像构建失败**
```bash
# 清理 Docker 缓存
docker system prune

# 重新构建
docker build --no-cache -t erp-demo:latest .
```

**3. 服务启动后无法访问**
```bash
# 检查容器状态
docker-compose ps

# 查看详细日志
docker-compose logs erp-frontend
```

**4. SPA 路由 404 错误**
检查 `nginx.conf` 中的 `try_files` 配置是否正确。

### 📈 生产环境部署

#### 性能优化建议
1. **启用 HTTP/2**: 在生产环境中配置 HTTPS 和 HTTP/2
2. **CDN 集成**: 将静态资源上传到 CDN
3. **镜像优化**: 使用多阶段构建减小镜像体积
4. **监控告警**: 集成 Prometheus + Grafana 监控

#### 安全加固
1. **HTTPS 配置**: 生产环境必须使用 HTTPS
2. **安全头加强**: 根据需求调整 CSP 等安全头
3. **访问控制**: 配置防火墙和访问限制
4. **定期更新**: 保持基础镜像和依赖包更新

### 📝 部署检查清单

- [ ] 前端项目构建成功 (`dist` 目录存在)
- [ ] Docker 服务正常运行
- [ ] 端口 8080 未被占用
- [ ] 容器启动成功 (`docker-compose ps` 显示 Up)
- [ ] 健康检查通过 (`curl http://localhost:8080/health`)
- [ ] 应用页面正常访问
- [ ] 路由跳转功能正常
- [ ] 静态资源加载正常

---

**🎉 部署完成后，您可以将演示地址 `http://localhost:8080` 提供给 PM 进行功能验收！**