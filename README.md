# 🌌 Universal Cognitive Distiller (通用认知蒸馏控制台)

[![Next.js](https://img.shields.io/badge/Next.js-15.0-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![Electron](https://img.shields.io/badge/Electron-42.2-blue?style=for-the-badge&logo=electron)](https://electronjs.org)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

An elite, cyber-style Next.js + Electron standalone desktop application designed to **distill deep cognitive frameworks, decision logic, and mental models** from any person or target. Generates highly structured `SKILL.md` output leveraging prioritized private corpus ingestion and advanced anti-bot bypassed internet crawling DNA.

一款极客未来主义风格的 Next.js + Electron 桌面级开源数字人**认知架构与心智模型蒸馏控制台**。支持强制投喂私有语料（PDF/EPUB 电子书/文档）与全网深度爬虫检索，一秒透视并生成目标人物的决策逻辑与方法论框架（`SKILL.md`）。

---

## ✨ Key Features (核心亮点)

- 🌐 **12 Languages Localization**: Seamless, real-time dynamic UI translation supporting `简体中文`, `English`, `日本語`, `Français`, `Deutsch`, `한국어`, etc.
- 1️⃣ **1-Click API Presets**: Built-in templates for **DeepSeek**, **SiliconFlow** (硅基流动), **Ollama** (Local LLMs), **OpenRouter**, and **OpenAI**—automatically populating correct Base URLs and models.
- 🛠️ **Smart Base URL Normalizer**: Cloud-immune URL parser that intelligently auto-completes `/v1` suffixes (or `/api/v1` for OpenRouter), preventing typical connection 404 errors.
- 📚 **Advanced Private Ingestion**: Drag-and-drop support to ingest local `.pdf`, `.epub`, `.doc`, `.docx`, and `.txt` files (<4MB), automatically parsed via background microservices.
- 🕷️ **Anti-Bot Search Pipeline**: Immunized from Google search recaptcha blocks via optional free **Serper API Key** integration for stable long-form article crawling.
- 🔒 **100% Offline & Private Security**: Standard Node.js standalone server launches completely isolated inside Electron without global environment dependencies.

---

## 🛠️ Quick Start (快速启动)

### 1. Installation
Clone the repository and install dependencies:
```bash
git clone https://github.com/YOUR_USERNAME/universal-cognitive-distiller.git
cd universal-cognitive-distiller
npm install
```

### 2. Development
Run the hot-reloading Next.js development server:
```bash
npm run dev
# The browser preview will be available at http://localhost:3000 (or 3001 if occupied)
```

### 3. Desktop Application Packing (打包)

To pack the production standalone application for your platform:

**macOS Pack (macOS `.zip` build):**
```bash
npm run build:mac
```
*Outputs a standalone, independent native `Nuwa Distiller.app` bundle in `dist/` with a Big Sur squircle-rounded app icon.*

**Windows Pack:**
```bash
npm run build:win
```

---

## 💡 Configuration Guide (接入指南)

1. **大模型 API Key**：支持各大厂商。如果选择 **Ollama**（本地离线模型，如 `llama3`），则不需要填写任何 Key（随意输入占位符即可）。
2. **Serper API Key (可选)**：用于在公网网页版或高频检索时规避谷歌反爬。可在 [Serper.dev](https://serper.dev) 免费注册获取 2,500 次无阻碍联网检索额度。
3. **局域网共享**：在本地启动服务后，同一 Wi-Fi 下的用户均可在手机或浏览器中通过内网 IP（如 `http://<your-mac-ip>:3001`）直接打开使用，非常适合团队协助。

---

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
