
import express from 'express'
import axios from 'axios'

const router = express.Router()

const API = 'https://api.openweathermap.org/data/2.5'

async function getCoordinates(city) {
  const key = process.env.OPENWEATHER_API_KEY

  if (!key) {
    throw new Error('Weather API key is missing in server/.env')
  }

  const response = await axios.get(`${API}/weather`, {
    params: { q: city, appid: key, units: 'metric' },
  })

  return {
    lat: response.data.coord.lat,
    lon: response.data.coord.lon,
    city: response.data.name,
    country: response.data.sys.country,
    timezone: response.data.timezone,
  }
}

// Current weather
router.get('/', async (req, res) => {
  try {
    const city = req.query.city?.trim()

    if (!city) {
      return res.status(400).json({ message: 'Please enter a city name.' })
    }

    const key = process.env.OPENWEATHER_API_KEY
    if (!key) {
      return res.status(500).json({ message: 'Weather API key is missing.' })
    }

    const response = await axios.get(`${API}/weather`, {
      params: { q: city, appid: key, units: 'metric' },
    })

    const data = response.data

    res.json({
      city: data.name,
      country: data.sys.country,
      temperature: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      condition: data.weather[0].description,
      icon: data.weather[0].icon,
      sunrise: data.sys.sunrise,
      sunset: data.sys.sunset,
      timezone: data.timezone,
      pressure: data.main.pressure,
      visibility: data.visibility,
      coordinates: data.coord,
    })
  } catch (error) {
    const status = error.response?.status

    if (status === 404) {
      return res.status(404).json({ message: 'City not found. Check the spelling.' })
    }

    if (status === 401) {
      return res.status(502).json({
        message: 'Weather API key is invalid or not active yet.',
      })
    }

    console.error('Current weather error:', error.message)
    res.status(502).json({ message: 'Unable to fetch current weather.' })
  }
})

// Five-day forecast with 3-hour forecast intervals
router.get('/forecast', async (req, res) => {
  try {
    const city = req.query.city?.trim()

    if (!city) {
      return res.status(400).json({ message: 'Please enter a city name.' })
    }

    const location = await getCoordinates(city)
    const response = await axios.get(`${API}/forecast`, {
      params: {
        lat: location.lat,
        lon: location.lon,
        appid: process.env.OPENWEATHER_API_KEY,
        units: 'metric',
      },
    })

    res.json({
      city: location.city,
      country: location.country,
      timezone: location.timezone,
      forecast: response.data.list.map((item) => ({
        time: item.dt,
        temperature: Math.round(item.main.temp),
        feelsLike: Math.round(item.main.feels_like),
        humidity: item.main.humidity,
        windSpeed: item.wind.speed,
        condition: item.weather[0].description,
        icon: item.weather[0].icon,
        rain: item.rain?.['3h'] ?? 0,
      })),
    })
  } catch (error) {
    console.error('Forecast error:', error.message)
    res.status(error.response?.status === 404 ? 404 : 502).json({
      message: error.response?.status === 404
        ? 'City not found.'
        : error.response?.status === 401
          ? 'Weather API key is invalid or not active yet.'
          : 'Unable to fetch forecast data.',
    })
  }
})

// Air quality
router.get('/air-quality', async (req, res) => {
  try {
    const city = req.query.city?.trim()

    if (!city) {
      return res.status(400).json({ message: 'Please enter a city name.' })
    }

    const location = await getCoordinates(city)
    const response = await axios.get(`${API}/air_pollution`, {
      params: {
        lat: location.lat,
        lon: location.lon,
        appid: process.env.OPENWEATHER_API_KEY,
      },
    })

    const item = response.data.list[0]

    res.json({
      city: location.city,
      aqi: item.main.aqi,
      components: item.components,
      observedAt: item.dt,
    })
  } catch (error) {
    console.error('Air-quality error:', error.message)
    res.status(error.response?.status === 404 ? 404 : 502).json({
      message: error.response?.status === 401
        ? 'Weather API key is invalid or not active yet.'
        : 'Unable to fetch air-quality data.',
    })
  }
})

export default router
