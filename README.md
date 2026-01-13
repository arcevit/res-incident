# Res - Incident Management Application

Res is a incident management application built with Vue 3, providing a interface for tracking, monitoring, and managing incidents. The application features a responsive UI with data visualization, filtering capabilities, and real-time updates.

## 🚀 Tech Stack

### Core Technologies

- **Vue 3** - Progressive JavaScript framework with Composition API
- **TypeScript** - Type-safe development
- **Vite** - Next-generation frontend tooling
- **Vuetify** - Material Design component framework
- **Vue Router** - Official routing library

### State Management & Data Fetching

- **TanStack Query** (Vue Query ) - Powerful data synchronization and caching
- **Axios** - HTTP client for API requests

### Development Tools

- **MSW** (Mock Service Worker ) - API mocking for development and testing

## 📁 Project Structure

```
res/
├── public/                      # Static assets
│   └── mockServiceWorker.js    # MSW service worker
├── src/
│   ├── assets/                 # Global styles and assets
│   │   ├── base.css           # Base styles
│   │   ├── main.css           # Main stylesheet
│   │   └── mocks/             # Mock data for development
│   │       ├── browser.ts     # MSW browser setup
│   │       ├── handlers.ts    # API mock handlers
│   │       └── mockData.ts    # Mock datasets
│   ├── components/            # Reusable Vue components
│   │   ├── CircularLoading.vue
│   │   ├── ErrorView.vue
│   │   ├── SnackBarView.vue
│   │   ├── TableView.vue
│   │   └── index.ts           # Component exports
│   ├── core/                  # Core utilities and configurations
│   │   ├── apiUtils/
│   │   │   ├── axios.ts       # Axios configuration
│   │   │   └── queryHelper.ts # TanStack Query helpers
│   │   └── config/
│   │       └── config.ts      # App configuration
│   ├── features/              # Feature-based modules
│   │   ├── incidents/         # Incident management feature
│   │   │   ├── components/    # Feature-specific components
│   │   │   │   ├── ActionMenu.vue
│   │   │   │   ├── SeverityView.vue
│   │   │   │   └── StatusChip.vue
│   │   │   ├── pages/         # Feature pages
│   │   │   │   ├── IncidentsView.vue
│   │   │   │   └── IncidentView.vue
│   │   │   ├── services/      # API service layer
│   │   │   │   ├── incident.ts
│   │   │   │   └── incidents.ts
│   │   │   ├── type/          # TypeScript type definitions
│   │   │   │   └── incdent.ts
│   │   │   └── utils/         # Feature utilities
│   │   │       ├── colorMaps.ts
│   │   │       ├── constants.ts
│   │   │       ├── dateTime.ts
│   │   │       ├── iconMaps.ts
│   │   │       └── tableHeaders.ts
│   │   └── feat2/             # Additional features
│   ├── layout/                # Layout components
│   │   ├── LayoutView.vue
│   │   └── index.ts
│   ├── plugins/               # Vue plugins configuration
│   │   └── vuetify.ts         # Vuetify setup
│   ├── router/                # Application routing
│   │   └── index.ts
│   ├── views/                 # Top-level views
│   │   └── HomeView.vue
│   ├── App.vue                # Root component
│   └── main.ts                # Application entry point
├── vite.config.ts             # Vite configuration
├── vitest.config.ts           # Vitest configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Project dependencies

```

## 🏗️ Architecture

The project follows a **feature-based architecture** with clear separation of concerns:

- **Components**: Reusable UI components shared across features
- **Features**: Self-contained modules with their own components, services, types, and utilities
- **Core**: Shared utilities, API configurations, and application-wide helpers
- **Layout**: Application shell and layout components
- **Router**: Centralized routing configuration

## 🎯 Key Features

- **Incident Dashboard**: View and filter incidents by status, severity, and urgency
- **Incident Details**: Detailed view of individual incidents
- **Real-time Updates**: TanStack Query for efficient data synchronization
- **Mock API**: MSW for development without backend dependency
- **Responsive Design**: Mobile-friendly Vuetify components
- **Type Safety**: Full TypeScript support across the application

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```
