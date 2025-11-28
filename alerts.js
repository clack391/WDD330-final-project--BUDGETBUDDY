const alertContainer = document.getElementById('alert-container');

/**
 * Displays an alert message at the top of the page.
 * @param {string} message The message to display.
 * @param {string} type The type of alert ('success', 'error', 'info'). Defaults to 'info'.
 * @param {number} duration The duration in milliseconds before the alert disappears. Defaults to 3000.
 */
export function showAlert(message, type = 'info', duration = 3000) {
  if (!alertContainer) {
    console.error('Alert container not found!');
    return;
  }

  const alertBox = document.createElement('div');
  alertBox.className = `alert alert-${type}`;
  alertBox.textContent = message;

  alertContainer.appendChild(alertBox);

  setTimeout(() => {
    alertBox.remove();
  }, duration);
}