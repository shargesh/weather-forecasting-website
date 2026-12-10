
import { useState } from 'react'
import './App.css'

const popularCities = [
  'Chennai',
  'Mumbai',
  'Delhi',
  'Bengaluru',
  'Hyderabad',
  'Kolkata',
]

const hourlyForecast = [
  { time: 'Now', icon: '🌤️', temp: 34 },
  { time: '2 PM', icon: '☀️', temp: 35 },
  { time: '3 PM', icon: '🌤️', temp: 34 },
  { time: '4 PM', icon: '🌤️', temp: 33 },
  { time: '5 PM', icon: '🌥️', temp: 32 },
  { time: '6 PM', icon: '🌙', temp: 30 },
  { time: '7 PM', icon: '🌙', temp: 29 },
  { time: '8 PM', icon: '🌙', temp: 28 },
]

const fiveDayForecast = [
  { day: 'Mon', date: '26 May', icon: '🌤️', high: 34, low: 28, condition: 'Partly cloudy' },
  { day: 'Tue', date: '27 May', icon: '☀️', high: 35, low: 28, condition: 'Sunny' },
  { day: 'Wed', date: '28 May', icon: '☀️', high: 36, low: 29, condition: 'Sunny' },
  { day: 'Thu', date: '29 May', icon: '🌤️', high: 34, low: 28, condition: 'Partly cloudy' },
  { day: 'Fri', date: '30 May', icon: '🌧️', high: 32, low: 27, condition: 'Light rain' },
]

function getWeatherIcon(condition = '') {
  const text = condition.toLowerCase()
  if (text.includes('thunder')) return '⛈️'
  if (text.includes('rain') || text.includes('drizzle')) return '🌧️'
  if (text.includes('snow')) return '❄️'
  if (text.includes('cloud')) return '🌤️'
  if (text.includes('clear')) return '☀️'
  if (text.includes('mist') || text.includes('fog') || text.includes('haze')) return '🌫️'
  return '🌤️'
}

function App() {
  const [cityInput, setCityInput] = useState('Chennai')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [activeNav, setActiveNav] = useState('Home')
  const [savedCities, setSavedCities] = useState([])
  const [darkMode, setDarkMode] = useState(true)

  async function searchWeather(city = cityInput) {
    const requestedCity = city.trim()
    if (!requestedCity) {
      setError('Please enter a city name.')
      return
    }

    setLoading(true)
    setError('')
    setCityInput(requestedCity)

    try {
      const response = await fetch(
        `http://localhost:5000/api/weather?city=${encodeURIComponent(requestedCity)}`
      )
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to fetch weather.')
      }

      setWeather(data)
      setCityInput(data.city)
      setActiveNav('Home')
    } catch (err) {
      setError(err.message || 'Could not connect to the weather server.')
    } finally {
      setLoading(false)
    }
  }

  function toggleSavedCity() {
    if (!weather) return
    setSavedCities((current) =>
      current.includes(weather.city)
        ? current.filter((city) => city !== weather.city)
        : [...current, weather.city]
    )
  }

  const temperature = weather?.temperature ?? 34
  const condition = weather?.condition ?? 'Partly cloudy'
  const isSaved = weather ? savedCities.includes(weather.city) : false
  const alerts = weather
    ? [
        ...(temperature >= 40
          ? [{ title: 'High temperature warning', message: 'Stay hydrated and avoid prolonged exposure to direct sunlight.', icon: '🌡️' }]
          : []),
        ...(condition.toLowerCase().includes('thunder')
          ? [{ title: 'Thunderstorm alert', message: 'Seek shelter and avoid exposed outdoor areas.', icon: '⛈️' }]
          : []),
        ...(condition.toLowerCase().includes('rain')
          ? [{ title: 'Rain advisory', message: 'Rain is reported for this location. Take care while travelling.', icon: '🌧️' }]
          : []),
      ]
    : []

  return (
    <main className={`app-shell ${darkMode ? 'dark-theme' : 'light-theme'}`}>
      <div className="sky-background" />

      <header className="topbar">
        <a className="brand" href="#home" onClick={() => setActiveNav('Home')}>
          <span className="brand-icon">🌤️</span>
          <span>
            <strong>SkyWatch <em>India</em></strong>
            <small>Weather Forecasting for a Safer Tomorrow</small>
          </span>
        </a>

        <nav className="navigation">
          {[
            ['Home', '⌂'],
            ['Saved Cities', '♡'],
            ['Alerts', '♧'],
            ['About', 'ⓘ'],
          ].map(([label, icon]) => (
            <button
              key={label}
              className={`nav-link ${activeNav === label ? 'active' : ''}`}
              onClick={() => setActiveNav(label)}
            >
              <span>{icon}</span> {label}
              {label === 'Alerts' && alerts.length > 0 && (
                <b className="notification-dot">{alerts.length}</b>
              )}
            </button>
          ))}
        </nav>

        <button
          className="theme-toggle"
          onClick={() => setDarkMode((current) => !current)}
          aria-label="Toggle theme"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <span className="eyebrow">YOUR DAILY WEATHER COMPANION</span>
          <h1>Your Weather,<br /><span>Your Way</span></h1>
          <p>Stay informed. Stay prepared.</p>
          <p className="hero-subtitle">Real-time weather updates for every city in India.</p>
        </div>

        <div className="search-area">
          <form
            className="search-bar"
            onSubmit={(event) => {
              event.preventDefault()
              searchWeather()
            }}
          >
            <span className="search-icon">⌕</span>
            <input
              value={cityInput}
              onChange={(event) => setCityInput(event.target.value)}
              placeholder="Enter an Indian city (e.g. Chennai, Mumbai, Delhi)"
              aria-label="Search city"
            />
            <button type="submit" disabled={loading}>
              {loading ? 'Loading…' : '➜ Search'}
            </button>
          </form>

          <div className="popular-cities">
            <span>Popular cities:</span>
            {popularCities.map((city) => (
              <button key={city} onClick={() => searchWeather(city)}>{city}</button>
            ))}
          </div>

          {error && <div className="error-message">⚠️ {error}</div>}
        </div>
      </section>

      {activeNav === 'Saved Cities' ? (
        <section className="content-panel page-message">
          <h2>♡ Saved Cities</h2>
          <p>Your favourite places, all in one spot.</p>
          {savedCities.length === 0 ? (
            <p>No saved cities yet. Search for a city and press “Save city”.</p>
          ) : (
            <div className="saved-city-list">
              {savedCities.map((city) => (
                <button key={city} onClick={() => searchWeather(city)}>{city} ↗</button>
              ))}
            </div>
          )}
        </section>
      ) : activeNav === 'About' ? (
        <section className="content-panel page-message">
          <h2>About SkyWatch India</h2>
          <p>A weather dashboard designed to help you plan your day with current conditions, forecasts, and weather alerts.</p>
        </section>
      ) : activeNav === 'Alerts' ? (
        <section className="content-panel page-message">
          <h2>Weather Alerts</h2>
          {alerts.length ? alerts.map((alert) => (
            <p key={alert.title}>{alert.icon} <strong>{alert.title}</strong> — {alert.message}</p>
          )) : <p>No weather alerts for the currently loaded city.</p>}
        </section>
      ) : (
        <>
          <section className="overview-grid">
            <article className="current-weather glass-card">
              <div className="current-weather-content">
                <div className="location-line">📍 {weather ? `${weather.city}, ${weather.country || 'India'}` : 'Chennai, India'}</div>
                <div className="current-date">{new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</div>
                <div className="main-weather">
                  <span className="main-weather-icon">{getWeatherIcon(condition)}</span>
                  <div>
                    <div className="big-temperature">{temperature}<span>°C</span></div>
                    <div className="condition-text">{condition.charAt(0).toUpperCase() + condition.slice(1)}</div>
                  </div>
                </div>
                <div className="feels-line">
                  Feels like {weather?.feelsLike ?? '—'}°C <span>•</span> Humidity {weather?.humidity ?? '—'}%
                </div>
              </div>
              <div className="weather-card-footer">
                <span>LIVE WEATHER</span>
                <span>{weather ? '● Data received' : 'Search a city to load live data'}</span>
              </div>
            </article>

            <div className="stats-grid">
              <article className="stat-card glass-card">
                <span className="stat-icon coral">🌡️</span>
                <div><p>Temperature</p><strong>{weather ? `${weather.temperature}°C` : '—'}</strong><small>Feels like {weather?.feelsLike ?? '—'}°C</small></div>
              </article>
              <article className="stat-card glass-card">
                <span className="stat-icon blue">💧</span>
                <div><p>Humidity</p><strong>{weather ? `${weather.humidity}%` : '—'}</strong><small>Relative humidity</small></div>
              </article>
              <article className="stat-card glass-card">
                <span className="stat-icon cyan">〰️</span>
                <div><p>Wind Speed</p><strong>{weather ? `${weather.windSpeed} m/s` : '—'}</strong><small>Current wind</small></div>
              </article>
              <article className="stat-card glass-card">
                <span className="stat-icon green">◉</span>
                <div><p>Conditions</p><strong className="condition-stat">{weather ? 'Current' : 'Awaiting data'}</strong><small>{weather ? condition : 'Search a city'}</small></div>
              </article>
            </div>

            <article className="map-card glass-card">
              <div className="map-visual">
                <span className="map-pin">📍</span>
                <div><strong>{weather?.city ?? 'Chennai'}</strong><small>{weather?.country ?? 'Tamil Nadu, India'}</small></div>
              </div>
              <div className="sun-times">
                <div><span>🌅</span><p>Sunrise<small>Local time</small></p></div>
                <div><span>🌇</span><p>Sunset<small>Local time</small></p></div>
              </div>
              <p className="map-note">Location overview</p>
            </article>
          </section>

          <section className="lower-grid">
            <div className="left-column">
              <article className="forecast-panel glass-card">
                <div className="section-heading">
                  <h2><span>◷</span> Hourly Forecast</h2>
                  <span className="demo-label">Preview</span>
                </div>
                <div className="hourly-list">
                  {hourlyForecast.map((item) => (
                    <div className="hour-card" key={item.time}>
                      <span>{item.time}</span>
                      <strong>{item.icon}</strong>
                      <b>{item.temp + (temperature - 34)}°</b>
                    </div>
                  ))}
                </div>
                <p className="data-note">Hourly values are sample UI data, not a live forecast.</p>
              </article>

              <article className="forecast-panel glass-card">
                <div className="section-heading">
                  <h2><span>▦</span> 5-Day Forecast</h2>
                  <span className="demo-label">Preview</span>
                </div>
                <div className="five-day-list">
                  {fiveDayForecast.map((item) => (
                    <div className="day-card" key={item.day}>
                      <strong>{item.day}</strong>
                      <small>{item.date}</small>
                      <span className="day-icon">{item.icon}</span>
                      <b>{item.high}° <small>/ {item.low}°</small></b>
                      <p>{item.condition}</p>
                    </div>
                  ))}
                </div>
                <p className="data-note">Five-day values are sample UI data until a forecast API is connected.</p>
              </article>
            </div>

            <div className="right-column">
              <article className="alerts-panel glass-card">
                <div className="section-heading">
                  <h2>🚨 Weather Alerts</h2>
                  <span className="alert-count">{alerts.length} active</span>
                </div>
                {alerts.length ? alerts.map((alert) => (
                  <div className="alert-item" key={alert.title}>
                    <span>{alert.icon}</span>
                    <div><strong>{alert.title}</strong><p>{alert.message}</p></div>
                  </div>
                )) : (
                  <div className="no-alerts">
                    <span>✓</span>
                    <div><strong>No active alerts</strong><p>Weather alerts will appear here when conditions match the alert rules.</p></div>
                  </div>
                )}
                <p className="data-note">Alerts use current conditions and basic temperature rules.</p>
              </article>

              <article className="insights-panel glass-card">
                <div className="section-heading">
                  <h2>◈ Air &amp; Weather Insights</h2>
                </div>
                <div className="insight-row"><span className="insight-icon green">◉</span><span>Air Quality Index</span><b>—</b><small>Not connected</small></div>
                <div className="insight-row"><span className="insight-icon purple">☼</span><span>UV Index</span><b>—</b><small>Not connected</small></div>
                <div className="insight-row"><span className="insight-icon cyan">◎</span><span>Visibility</span><b>—</b><small>Not provided</small></div>
                <p className="data-note">Connect an air-quality API to show real readings.</p>
              </article>

              <article className="saved-panel glass-card">
                <div className="section-heading"><h2>♡ Your City</h2></div>
                <p>Keep this location handy for quick access.</p>
                <button className="save-button" onClick={toggleSavedCity} disabled={!weather}>
                  {isSaved ? '♥ Saved city' : '♡ Save city'}
                </button>
              </article>
            </div>
          </section>
        </>
      )}

      <footer className="footer">
        <span>🌤️ SkyWatch India</span>
        <span>Weather awareness for a safer tomorrow.</span>
      </footer>
    </main>
  )
}

export default App
