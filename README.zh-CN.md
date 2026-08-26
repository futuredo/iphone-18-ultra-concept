# iPhone 18 Ultra 概念网页

[English](README.md) · [在线演示](https://futuredo.github.io/iphone-18-ultra-concept/)

这是一个以“iPhone 18 Ultra”为题材的独立概念网页实验，重点探索空间层次、编辑式排版、钛金属与玻璃质感、粒子动效和产品定制交互。项目使用原生前端技术实现，不依赖构建工具。

> 本项目仅用于界面设计与前端技术展示，与 Apple Inc. 无隶属、授权或合作关系；页面中的产品和规格均为虚构概念。

## 主要体验

- 写实渲染与 CAD 蓝图视图之间的视觉切换。
- 多层景深、滚动视差和空间化产品叙事。
- Canvas 粒子背景与随指针变化的光影反馈。
- CSS 3D 旋钮、微刻度和设备配色定制交互。
- 桌面与移动端响应式布局。

## 本地运行

```bash
git clone https://github.com/futuredo/iphone-18-ultra-concept.git
cd iphone-18-ultra-concept
python3 -m http.server 8000
```

浏览器访问 `http://localhost:8000`。

## 技术栈

- HTML5 / CSS3
- Vanilla JavaScript / ES6+
- Canvas / CSS 3D Transform / RequestAnimationFrame
- GitHub Actions / GitHub Pages

## 部署

仓库通过 `.github/workflows/deploy.yml` 自动发布到 GitHub Pages；每次推送 `main` 都会更新在线演示。
