# ⇄ Simple File Converter

A modern, high-performance web application designed for instant, local file conversion. Built with a premium aesthetic and optimized for mobile deployment on Google Play and the App Store.

---

## ✨ Features

- **🚀 Instant Conversion**: Convert images (PNG, JPG, WebP) directly in your browser without uploading to any server.
- **💎 Premium UI**: Glassmorphism design with smooth micro-animations and a sleek dark mode.
- **📱 Mobile Ready**: Pre-configured with **Capacitor** for seamless Android and iOS deployment.
- **🔒 Privacy First**: Your files never leave your device. All processing happens locally via the Canvas API.
- **📦 Lightweight**: Zero-dependency frontend architecture for lightning-fast load times.

---

## 🛠 Tech Stack

- **Core**: HTML5, Vanilla JavaScript (ES Module)
- **Styling**: Modern CSS3 (Glassmorphism, CSS Variables, Keyframe Animations)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Native Bridge**: [Capacitor](https://capacitorjs.com/)

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.0 or newer)

### 1. Installation
```bash
npm install
```

### 2. Development
Run the local development server:
```bash
npm run dev
```

### 3. Production Build
Optimize the assets for deployment:
```bash
npm run build
```

---

## 📱 Mobile Deployment (Android App Bundle)

To generate an `.aab` for Google Play:

1. **Build the web assets**: `npm run build`
2. **Sync with Capacitor**: `npx cap sync`
3. **Open in Android Studio**: `npx cap open android`
4. **Generate Signed Bundle**: Use the **Build > Generate Signed Bundle / APK** menu in Android Studio.

---

## 🧾 License

Licensed under the [Apache 2.0 License](LICENSE).  
Publishing on Google Play / App Store is **reserved by the original author**.

---

## 👨‍💻 Author

**Yiğit Güven**  
[GitHub](https://github.com/yigit-guven/) — [Google Play Store](https://play.google.com/store/apps/dev?id=7128980680944660685)
