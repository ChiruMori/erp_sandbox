#!/bin/bash

# ERP Demo 部署脚本
# 使用方法: ./deploy.sh

set -e

echo "=========================================="
echo "ERP Demo 部署脚本"
echo "=========================================="
echo

# 检查 Docker 是否安装
if ! command -v docker &> /dev/null; then
    echo "错误: Docker 未安装或不在 PATH 中"
    exit 1
fi

# 检查 docker-compose 是否安装
if ! command -v docker-compose &> /dev/null; then
    echo "错误: docker-compose 未安装或不在 PATH 中"
    exit 1
fi

echo "1. 构建前端项目..."
if command -v pnpm &> /dev/null; then
    pnpm build
elif command -v npm &> /dev/null; then
    npm run build
else
    echo "错误: 未找到 pnpm 或 npm"
    exit 1
fi

echo
echo "2. 构建 Docker 镜像..."
docker build -t erp-demo:latest .

echo
echo "3. 停止并删除现有容器..."
docker-compose down 2>/dev/null || true

echo
echo "4. 启动新容器..."
docker-compose up -d

echo
echo "=========================================="
echo "部署成功！"
echo "访问地址: http://localhost:8080"
echo "健康检查: http://localhost:8080/health"
echo "=========================================="
echo
echo "查看容器日志:"
echo "docker-compose logs -f erp-frontend"
echo
echo "停止服务:"
echo "docker-compose down"
echo

# 等待服务启动并检查健康状态
echo "等待服务启动..."
sleep 5

if curl -f http://localhost:8080/health &>/dev/null; then
    echo "✅ 服务已成功启动并运行正常"
else
    echo "⚠️  服务可能还在启动中，请稍后检查"
fi