// The API stores titles HTML-escaped (for example "&" comes back as "&amp;").
// Decode them back to plain text for display. DOMParser only parses the
// string as inert text, so nothing in it can run.
export function decodeHtmlEntities(text) {
  const value = String(text ?? '');
  if (!value.includes('&')) {
    return value;
  }
  const doc = new DOMParser().parseFromString(value, 'text/html');
  return doc.documentElement.textContent ?? value;
}

export function normalizeTodo(todo) {
  return { ...todo, title: decodeHtmlEntities(todo.title) };
}
