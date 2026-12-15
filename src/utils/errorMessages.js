// Turns failed requests into friendly messages. Status codes and server
// responses stay out of the UI so system details are never shown to users.
export function getFriendlyErrorMessage(action, error) {
  if (error?.name === 'TypeError') {
    return `Couldn't ${action}. Please check your internet connection and try again.`;
  }
  if (error?.status === 401) {
    return 'Your session has expired. Please log off and log on again.';
  }
  return `Couldn't ${action}. Please try again in a moment.`;
}

// Throws an error that carries the HTTP status for getFriendlyErrorMessage
export function assertOk(response) {
  if (!response.ok) {
    const error = new Error('Request failed');
    error.status = response.status;
    throw error;
  }
}
