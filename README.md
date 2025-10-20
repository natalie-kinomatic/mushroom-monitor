# 🍄 Mushroom Monitor

A progressive full-stack learning project that grows from a simple static dashboard into a real-time, immersive IoT environment monitor for mushroom cultivation.

---

## 🧠 Overview
**Mushroom Monitor** is a staged learning project following the Level 0–6 curriculum.  
It begins as a static web dashboard and gradually expands to include backend services, real-time IoT data, 3D visualization, and immersive WebXR interaction.

Each level builds on the previous one with new languages, frameworks, and professional engineering practices.

---

## 🎯 Level Breakdown

### **Level 1 — Web Foundations**
> *Goal:* Learn core web technologies and JavaScript fundamentals.  

- Build static HTML/CSS pages for:
  - Home (list of grow chambers)
  - Dashboard (timeline + parameter cards)
- Use vanilla JS to:
  - Filter chambers
  - Open “New Chamber” modal
  - Generate timeline ticks dynamically
- Display mock Chart.js graphs for humidity, CO₂, temperature, and light.  
- Auto-format with Prettier.

---

### **Level 2 — Frontend Application Development**
> *Goal:* Build scalable, component-based apps.  

- Convert static site into a **React + TypeScript** app (using Vite).  
- Add routing (Home ↔ Dashboard).  
- Style with Tailwind CSS.  
- Simulate live data with mock REST + WebSocket services.  
- Write unit tests (Jest + React Testing Library).  

---

### **Level 3 — Backend & APIs**
> *Goal:* Understand backend services, databases, and API integration.  

- Write a Go or Flask backend with REST endpoints.  
- Store chamber & telemetry data in PostgreSQL or SQLite.  
- Serve JSON endpoints for historical data.  
- Add basic user auth.  
- Connect React frontend to backend.  
- Optional Python microservice to analyze environmental stats.  

---

### **Level 4 — Company Environment**
> *Goal:* Learn DevOps and automation in a professional setup.  

- Study the architecture and CI/CD workflow.  
- Configure GitHub Actions to:
  - Run unit tests on PRs  
  - Auto-generate releases  
  - Run system tests on release builds  
- Use environment variables & staging environments.  

---

### **Level 5 — 3D Fundamentals**
> *Goal:* Visualize mushroom chambers in 3D.  

- Learn vector math, matrices, transformations.  
- Use Babylon.js or Three.js to render a 3D grow-room viewer.  
- Import GLB models (e.g., racks, humidifiers, lights).  
- Display live sensor values as floating 2D labels.  
- Optimize assets (DRACO compression).  

---

### **Level 6 — Immersive Web (WebXR)**
> *Goal:* Create an immersive, spatial version of the dashboard.  

- Enable WebXR mode to explore the grow room in VR.  
- Add teleportation and interactive UI panels.  
- Implement controller & hand tracking input.  
- Host and debug the PWA on a Meta Quest headset.  

---

## 🧰 Tech Stack (Overall)
| Category | Tools / Tech |
|-----------|--------------|
| **Frontend** | HTML • CSS • JavaScript → React • Tailwind • Vite |
| **Backend** | Go • Flask • PostgreSQL |
| **Realtime / IoT** | Raspberry Pi Pico • WebSocket • MQTT |
| **3D / XR** | Babylon.js • Three.js • React Three Fiber |
| **Testing / CI** | Jest • Playwright • GitHub Actions |
| **Dev Tools** | Prettier • ESLint • VS Code • Linear • GitHub |

---

