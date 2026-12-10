
# SkyWatch India 🌦️

A weather forecasting web application designed to help users check current weather conditions and stay aware of potentially hazardous weather.

## Features

- Search weather by city.
- View current temperature and feels-like temperature.
- Check humidity, wind speed, and weather conditions.
- Display weather alerts for high temperatures, heavy rain, and thunderstorms.
- Save frequently searched cities using MySQL (planned integration).
- Browser notifications for weather alerts (planned integration).

## Technology Stack

### Frontend
- React
- Vite
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js
- Axios
- CORS
- dotenv

### Database
- MySQL
- mysql2

### Weather Data
- OpenWeather API

## Project Structure

```text
weather_project/
├── .gitignore
├── README.md
├── client/
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       ├── main.jsx
│       └── services/
├── server/
│   ├── config/
│   │   └── db.js
│   ├── routes/
│   │   └── weatherRoutes.js
│   ├── services/
│   │   ├── alertService.js
│   │   ├── notificationService.js
│   │   └── scheduler.js
│   ├── .env
│   ├── package.json
│   └── server.js
└── database/
    └── schema.sql
```

## Prerequisites

Install the following before running the project:

- Node.js and npm
- MySQL Server
- MySQL Workbench (optional)
- An OpenWeather API key

## Setup Instructions

### 1. Configure the backend

Open a terminal in the `server` directory:

```bash
npm install
```

Create a `server/.env` file with your own credentials:

```env
PORT=5000
OPENWEATHER_API_KEY=your_openweather_api_key
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=india_weather
```

Do not commit your `.env` file or expose your API key.

### 2. Configure the database

Run the SQL statements in `database/schema.sql` using MySQL Workbench or the MySQL command-line client.

### 3. Start the backend

From the `server` directory:

```bash
npm run dev
```

The backend should run at:

http://localhost:5000

Health check:

http://localhost:5000/api/health

### 4. Start the frontend

Open a second terminal in the `client` directory:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually:

http://localhost:5173

## Environment Variables

Keep API keys and database credentials in `server/.env`. Never place private API keys in frontend environment variables or commit them to a public repository.

## Current Development Status

- React dashboard: created.
- Express backend and health endpoint: created.
- Weather API route: created; API key activation/configuration must be verified.
- MySQL connection: configuration created; database connection must be tested.
- Weather alerts, scheduler, and browser notifications: initial service code created; integration and testing remain.

## Future Improvements

- Five-day weather forecast.
- Browser geolocation.
- Saved city management.
- Scheduled weather checks.
- Better weather alert handling.
- Mobile-responsive dashboard enhancements.

## Disclaimer

App-generated threshold alerts are informational and are not a substitute for official weather warnings from the India Meteorological Department (IMD).

## License

This project is intended for educational and learning purposes.
