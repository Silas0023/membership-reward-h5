#!/bin/bash

echo "========================================"
echo "   系统资源检查"
echo "========================================"
echo ""

# 内存信息
echo "内存状态："
free -h
echo ""

# 内存详细信息
echo "内存详细："
cat /proc/meminfo | grep -E "MemTotal|MemFree|MemAvailable|Buffers|Cached|SwapTotal|SwapFree"
echo ""

# CPU信息
echo "CPU信息："
lscpu | grep -E "Model name|CPU\(s\)|Thread|Core"
echo ""

# 磁盘空间
echo "磁盘空间："
df -h
echo ""

# 进程内存占用TOP 10
echo "内存占用前10的进程："
ps aux --sort=-%mem | head -11
echo ""

# Node进程
echo "Node.js进程："
ps aux | grep node | grep -v grep
echo ""

# PM2进程
echo "PM2状态："
pm2 status
echo ""

# 系统负载
echo "系统负载："
uptime
echo ""

# 检查是否有内存错误
echo "最近的内存错误（如果有）："
dmesg | grep -i "memory\|oom\|killed" | tail -5