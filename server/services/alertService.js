
export function checkWeatherAlerts(weather) {
  const alerts = []

  if (!weather || typeof weather !== 'object') {
    return alerts
  }

  const temperature = Number(weather.temperature)
  const rain = Number(weather.rain ?? 0)
  const condition = String(weather.condition ?? '').toLowerCase()

  if (Number.isFinite(temperature) && temperature >= 40) {
    alerts.push({
      type: 'HIGH_TEMPERATURE',
      severity: 'warning',
      message: `High temperature alert: ${temperature}°C. Stay hydrated and avoid prolonged outdoor activity.`
    })
  }

  if (Number.isFinite(rain) && rain >= 7.5) {
    alerts.push({
      type: 'HEAVY_RAIN',
      severity: 'warning',
      message: `Heavy rain alert: rainfall is ${rain} mm. Be careful while travelling.`
    })
  }

  if (condition.includes('thunderstorm')) {
    alerts.push({
      type: 'THUNDERSTORM',
      severity: 'warning',
      message: 'Thunderstorm detected. Seek shelter and avoid exposed outdoor areas.'
    })
  }

  return alerts
}
