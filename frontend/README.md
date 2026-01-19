# ✈️ Flight Tracker

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/Frontend-React%20%7C%20TypeScript-61DAFB)
![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688)
![Tailwind](https://img.shields.io/badge/Style-Tailwind%20CSS-38B2AC)

A modern, full-stack flight search engine application that allows users to search for real-time flight availability, filter results, and analyze price trends. Built with **React** (Vite) on the frontend and **FastAPI** on the backend, integrated with the **Amadeus GDS API**.

![App Screenshot](./screenshots/app-preview.png)

## ✨ Key Features

- **Real-Time Flight Search**: Live pricing and availability using the Amadeus API.
- **Smart Autocomplete**: Search airports by city name or IATA code using a portal-based dropdown.
- **Advanced Filtering**: Filter by price range, number of stops, and specific airlines.
- **Visual Price Insights**: Interactive scatter chart to analyze price vs. departure time trends.
- **Shareable URLs**: Search state (origin, destination, dates, filters) is synced to the URL for easy sharing.
- **Recent History**: Locally stored recent searches for quick access.
- **Responsive Design**: Fully optimized for mobile and desktop with a custom drawer for mobile filters.
- **Polished UI**: Custom-built date pickers and dropdowns using React Portals to avoid z-index stacking issues.

## 🛠️ Tech Stack

### Frontend

- **Framework**: React 18 (Vite)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Visualization**: Recharts
- **Components**: React Datepicker, Headless UI concepts

### Backend

- **Framework**: FastAPI
- **Language**: Python 3.9+
- **HTTP Client**: HTTPX (Async)
- **API Integration**: Amadeus for Developers
- **Validation**: Pydantic

## 🚀 Getting Started

### Prerequisites

- Node.js (v16+)
- Python (v3.8+)
- Amadeus API Keys (Get them [here](https://developers.amadeus.com/))

### 1. Backend Setup

1. Navigate to the backend directory (or root if not separated):

    ```bash
    cd backend
    ```

2. Create a virtual environment:

    ```bash
    python -m venv venv
    # Windows
    .\venv\Scripts\activate
    # Mac/Linux
    source venv/bin/activate
    ```

3. Install dependencies:

    ```bash
    pip install -r requirements.txt
    ```

4. Create a `.env` file in the `app` or root directory:

    ```env
    # .env
    AMADEUS_CLIENT_ID=your_amadeus_api_key
    AMADEUS_CLIENT_SECRET=your_amadeus_api_secret
    AMADEUS_BASE_URL=[https://test.api.amadeus.com](https://test.api.amadeus.com)
    ALLOWED_ORIGINS=["http://localhost:5173"]
    ```

5. Run the server:

    ```bash
    uvicorn app.main:app --reload
    ```

The backend will start at `http://127.0.0.1:8000`.

### 2. Frontend Setup

1. Open a new terminal and navigate to the frontend directory:

    ```bash
    cd frontend
    ```

2. Install dependencies:

    ```bash
    npm install
    ```

3. Start the development server:

    ```bash
    npm run dev
    ```

The application will be available at `http://localhost:5173`.

## 🧩 Key Implementation Details

- **Portal Rendering**: The `AirportAutocomplete` and `CustomDatePicker` components use `createPortal` to render directly into the `document.body`. This solves CSS overflow and z-index issues when these components are placed inside constrained containers (like the search bar).
- **URL Synchronization**: The `useUrlSync` hook listens to store changes and updates `window.history` without reloading the page, ensuring that refreshing the page retains the exact search context.
- **Backend Caching**: The backend implements an LRU cache for the API token to prevent redundant authentication calls to Amadeus.

## 🤝 Contributing

Contributions are welcome! Please fork the repository and submit a pull request for any features, bug fixes, or enhancements.

## 📄 License

This project is open-source and available under the [MIT License](https://www.google.com/search?q=LICENSE).
