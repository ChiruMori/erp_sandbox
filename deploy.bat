@echo off
echo ==========================================
echo ERP Demo 部署脚本
echo ==========================================
echo.

echo 1. 构建前端项目...
pnpm build
if %errorlevel% neq 0 (
    echo 构建失败！
    pause
    exit /b 1
)

echo.
echo 2. 构建 Docker 镜像...
docker build -t erp-demo:latest .
if %errorlevel% neq 0 (
    echo Docker 镜像构建失败！
    pause
    exit /b 1
)

echo.
echo 3. 停止并删除现有容器...
docker-compose down

echo.
echo 4. 启动新容器...
docker-compose up -d
if %errorlevel% neq 0 (
    echo 容器启动失败！
    pause
    exit /b 1
)

echo.
echo ==========================================
echo 部署成功！
echo 访问地址: http://localhost:8080
echo 健康检查: http://localhost:8080/health
echo ==========================================
echo.
echo 查看容器日志:
echo docker-compose logs -f erp-frontend
echo.
echo 停止服务:
echo docker-compose down
echo.
pause