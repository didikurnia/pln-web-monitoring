# PLN Real-Time Monitoring Dashboard

A modern web dashboard for monitoring electrical grid status across Java-Bali regions (UP2B areas). Built with React, featuring an interactive map, real-time metrics visualization, and comprehensive monitoring tools.

![PLN Dashboard](https://img.shields.io/badge/PLN-Dashboard-cyan)
![React](https://img.shields.io/badge/React-19.0.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)
![Docker](https://img.shields.io/badge/Docker-Supported-2496ED)
![Cloud Run](https://img.shields.io/badge/Cloud%20Run-Ready-4285F4)

## 📸 Preview

The dashboard features:

- Interactive map of Java-Bali regions
- Real-time metrics display (Frequency, Load, Power Generation, Current)
- Region-specific detail pages with charts
- Dark/Light theme support
- Collapsible sidebar navigation

## 🛠️ Tech Stack

- **Frontend Framework:** React 19
- **Routing:** React Router v7
- **Styling:** Tailwind CSS
- **UI Components:** Shadcn/UI (Radix UI)
- **Map:** Leaflet + React-Leaflet
- **Charts:** Recharts
- **Icons:** Lucide React

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.x or higher) - [Download](https://nodejs.org/)
- **Yarn** (v1.22.x) - Package manager
- **Git** - For cloning the repository

### Check your installations:

```bash
node --version    # Should be v18.x or higher
yarn --version    # Should be 1.22.x
git --version
```

## 🚀 Installation

You can run this application in two ways: **Standard Installation** or **Docker** (recommended for quick setup).

---

### 🐳 Option 1: Docker Installation (Recommended)

#### Prerequisites:

- **Docker** - [Download](https://www.docker.com/get-started)
- **Docker Compose** - Usually included with Docker Desktop

#### Quick Start:

**Production Mode (Optimized Build):**

```bash
# Clone the repository
git clone <repository-url>
cd <project-folder>

# Run production build
docker-compose up frontend-prod -d

# Access at http://localhost:8080
```

**Development Mode (Hot Reload):**

```bash
# Clone the repository
git clone <repository-url>
cd <project-folder>

# Run development mode with hot-reload
docker-compose --profile dev up frontend-dev

# Access at http://localhost:3000
```

#### Docker Commands:

| Command                                        | Description                        |
| ---------------------------------------------- | ---------------------------------- |
| `docker-compose up frontend-prod -d`           | Run production build in background |
| `docker-compose --profile dev up frontend-dev` | Run dev mode with hot-reload       |
| `docker-compose down`                          | Stop and remove containers         |
| `docker-compose logs -f frontend-prod`         | View production logs               |
| `docker-compose restart frontend-prod`         | Restart production container       |

#### Manual Docker Build:

```bash
cd frontend

# Build production image
docker build -t pln-frontend:prod .

# Run production container
docker run -d -p 8080:80 --name pln-frontend pln-frontend:prod

# Build development image
docker build -t pln-frontend:dev -f Dockerfile.dev .

# Run development container
docker run -it -p 3000:3000 -v $(pwd)/src:/app/src --name pln-frontend-dev pln-frontend:dev
```

---

### 📦 Option 2: Standard Installation

#### Prerequisites:

- **Node.js** (v20.x or higher) - [Download](https://nodejs.org/)
- **Yarn** (v1.22.x) - Package manager
- **Git** - For cloning the repository

#### Check your installations:

```bash
node --version    # Should be v20.x or higher
yarn --version    # Should be 1.22.x
git --version
```

#### Installation Steps:

**Step 1: Clone the Repository**

```bash
git clone <repository-url>
cd <project-folder>
```

**Step 2: Navigate to Frontend Directory**

```bash
cd frontend
```

**Step 3: Install Dependencies**

```bash
yarn install
```

This will install all required packages including:

- React and React DOM
- Leaflet for maps
- Recharts for data visualization
- Tailwind CSS for styling
- Shadcn/UI components

**Step 4: Set Up Environment Variables**

Create a `.env` file in the `frontend` directory:

```bash
touch .env
```

Add the following content:

```env
REACT_APP_BACKEND_URL=http://localhost:3000
```

> **Note:** This is a frontend-only application with mocked data. No backend is required.

**Step 5: Start the Development Server**

```bash
yarn start
```

The application will start on `http://localhost:3000`

---

## ☁️ Cloud Deployment

### Google Cloud Run

This application is **Cloud Run ready**! Deploy to Google Cloud Run with continuous deployment from GitHub.

**Quick Deploy:**

```bash
gcloud builds submit --config cloudbuild.yaml
```

📖 **See full deployment guide**: [CLOUD_RUN_DEPLOYMENT.md](CLOUD_RUN_DEPLOYMENT.md)

**Features:**

- ✅ Auto-scaling (scales to zero)
- ✅ Automatic HTTPS
- ✅ GitHub integration (CI/CD)
- ✅ Free tier available

---

## 🎯 Usage

### Login

- Navigate to `http://localhost:3000`
- Enter any username and password (demo mode - all credentials accepted)
- Click "Login"

### Dashboard Navigation

| Feature     | Description                                        |
| ----------- | -------------------------------------------------- |
| **Map**     | Click on colored regions to view detailed overview |
| **Legend**  | Click region names in "GRID BOUNDARIES" panel      |
| **Sidebar** | Use collapse button (chevron) to expand/collapse   |
| **Theme**   | Click moon/sun icon in header to switch themes     |

### Pages

- **Dashboard** - Main map view with real-time metrics
- **Region Overview** - Detailed charts for each UP2B region
- **Event Log** - System event history
- **Alarm Management** - Active alarms and alerts
- **Notification** - System notifications

## 📁 Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── assets/
│   │   └── Logo_Only_PLN.png    # PLN logo
│   ├── components/
│   │   ├── ui/                   # Shadcn UI components
│   │   ├── Header.js             # Top navigation bar
│   │   ├── IndonesiaMap.js       # Leaflet map component
│   │   ├── MetricCard.js         # Metric display cards
│   │   ├── Sidebar.js            # Navigation sidebar
│   │   └── ThemeProvider.js      # Theme context
│   ├── pages/
│   │   ├── Dashboard.js          # Main dashboard
│   │   ├── Login.js              # Login page
│   │   ├── RegionOverview.js     # Region detail page
│   │   ├── Alarm.js              # Alarm management
│   │   ├── Event.js              # Event log
│   │   └── Notification.js       # Notifications
│   ├── App.js                    # Main app component
│   ├── index.js                  # Entry point
│   └── index.css                 # Global styles & Tailwind
├── package.json
├── tailwind.config.js
└── craco.config.js
```

## 🗺️ Map Regions

The dashboard monitors 5 UP2B (Unit Pelaksana Pengatur Beban) regions:

| Code   | Region      | Area             |
| ------ | ----------- | ---------------- |
| JAKBAN | UP2B JAKBAN | Jakarta & Banten |
| JABAR  | UP2B JABAR  | West Java        |
| JATENG | UP2B JATENG | Central Java     |
| JATIM  | UP2B JATIM  | East Java        |
| BALI   | UP2B BALI   | Bali             |

## 🎨 Customization

### Changing Theme Colors

Edit `src/index.css` to modify the color scheme:

```css
:root {
  --primary: 186 100% 42%; /* Cyan */
  --success: 142 76% 48%; /* Green */
  --warning: 45 93% 58%; /* Yellow */
  --danger: 0 72% 58%; /* Red */
}
```

### Adding New Regions

Edit `src/components/IndonesiaMap.js` to add new regions to the `regionsData` object.

## 🔧 Available Scripts

| Command      | Description            |
| ------------ | ---------------------- |
| `yarn start` | Run development server |
| `yarn build` | Build for production   |
| `yarn test`  | Run tests              |

## 📦 Building for Production

```bash
yarn build
```

This creates an optimized build in the `build/` folder ready for deployment.

## ⚠️ Important Notes

1. **Demo Mode**: All data is mocked. No real backend connection.
2. **Authentication**: Login accepts any credentials (demo purposes).
3. **Map Bounds**: Map is restricted to Java-Bali area only.

## 🐛 Troubleshooting

### Common Issues

**Port 3000 already in use:**

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
# Or use a different port
PORT=3001 yarn start
```

**Node modules issues:**

```bash
rm -rf node_modules
rm yarn.lock
yarn install
```

**Tailwind CSS not working:**

```bash
yarn add -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

## 📄 License

This project is proprietary software for PLN (Perusahaan Listrik Negara).

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

---

**Built with ❤️ for PLN Indonesia**
