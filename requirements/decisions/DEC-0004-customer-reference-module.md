# DEC-0004 Customer reference module

## 决策

在底座内新增 `Customer Reference Module`，作为业务开发样板，而不是完整 CRM 或底座默认业务产品。

## 理由

1. 参考模块可以验证底座全链路开发流程。
2. 客户管理场景通用、边界清晰，适合作为轻量定制项目样板。
3. 放在底座内更利于 AI 工具学习和复用实现风格。
4. 标注 reference module 可以避免污染底座定位。

## 影响

1. 新增 `customers` 表。
2. 新增 `/admin/customers` 和 `/api/customers`。
3. 后续真实客户项目可复制该模式，但不应把示例直接扩大成 CRM。

## 备选方案

1. 单独新建示例项目：可保持底座纯净，但无法在底座中验证标准开发闭环。
2. 使用产品管理作为参考模块：已有 product 骨架，但客户管理更能体现通用业务系统 CRUD。
