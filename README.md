# 🌦️ SkyWatch India

SkyWatch India is a full-stack weather forecasting web application developed to provide real-time weather information and help users stay informed about potentially hazardous weather conditions.

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- HTML5
- CSS3
- JavaScript

**Backend**
- Node.js
- Express.js
- Axios
- CORS
- dotenv

**Database**
- MySQL
- mysql2

**Weather API**
- OpenWeather API

## ✨ Features

- Search weather information by city.
- View current temperature and feels-like temperature.
- Check humidity and wind speed.
- Display weather alerts for high temperatures, heavy rain, and thunderstorms.

## 📂 Project Structure

```text
weather_project/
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
│   └── server.js
├── database/
│   └── schema.sql
├── .gitignore
└── README.md
```

## 🚀 Installation and Setup

### Prerequisites
- Node.js and npm
- MySQL Server
- OpenWeather API key

### 1. Clone Repository

```bash
git clone https://github.com/shargesh/weather-forecasting-website.git
cd weather-forecasting-website
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
OPENWEATHER_API_KEY=your_api_key
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=india_weather
```

### 3. Database Setup

Execute the SQL commands available in `database/schema.sql` using MySQL Workbench.

### 4. Run Backend

```bash
npm run dev
```

Backend runs at `http://localhost:5000`.

### 5. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL provided by Vite.

## 📌 Development Status

- React frontend dashboard created.
- Express backend and health endpoint created.
- Weather API route created.
- MySQL connection configuration created; testing pending.
- Weather alert and notification services initially developed; integration and testing pending.

## 🔮 Future Enhancements

- Five-day weather forecasting.
- Browser geolocation.
- Saved city management.
- Scheduled weather updates.
- Browser notifications.

## 👨‍💻 Developer

**Shargesh**

GitHub: [https://github.com/shargesh](https://github.com/shargesh)

**Project Repository:** [SkyWatch India](https://github.com/shargesh/weather-forecasting-website)
