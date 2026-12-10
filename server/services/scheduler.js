
import { checkWeatherAlerts } from './alertService.js'

let schedulerTimer = null

/**
 * Starts a recurring weather check.
 * fetchWeather must be an async function that returns weather data.
 */
export function startWeatherScheduler({
  fetchWeather,
  onAlerts,
  intervalMs = 15 * 60 * 1000
}) {
  if (typeof fetchWeather !== 'function') {
    throw new Error('fetchWeather must be a function')
  }

  if (typeof onAlerts !== 'function') {
    throw new Error('onAlerts must be a function')
  }

  if (schedulerTimer) {
    return
  }

  const runCheck = async () => {
    try {
      const weather = await fetchWeather()
      const alerts = checkWeatherAlerts(weather)

      if (alerts.length > 0) {
        await onAlerts(alerts, weather)
      }
    } catch (error) {
      console.error('Weather scheduler check failed:', error.message)
    }
  }

  // Check once immediately, then repeat at the configured interval.
  void runCheck()
  schedulerTimer = setInterval(runCheck, intervalMs)

  console.log('Weather scheduler started.')
}

export function stopWeatherScheduler() {
  if (schedulerTimer) {
    clearInterval(schedulerTimer)
    schedulerTimer = null
    console.log('Weather scheduler stopped.')
  }
}
