
/**
 * Browser notification helper for SkyWatch India.
 *
 * This file is intended to be used in the React frontend,
 * because the browser Notification API is not available
 * in a normal Node.js server.
 */

export async function requestNotificationPermission() {
  if (!('Notification' in window)) {
    return {
      success: false,
      message: 'This browser does not support notifications.'
    }
  }

  const permission = await Notification.requestPermission()

  return {
    success: permission === 'granted',
    message:
      permission === 'granted'
        ? 'Notifications enabled.'
        : 'Notification permission was not granted.'
  }
}

export function sendWeatherNotification(alert) {
  if (!('Notification' in window)) {
    return false
  }

  if (Notification.permission !== 'granted') {
    return false
  }

  if (!alert || !alert.message) {
    return false
  }

  new Notification(`SkyWatch India: ${alert.type || 'Weather Alert'}`, {
    body: alert.message,
    icon: '/weather-icon.png'
  })

  return true
}
