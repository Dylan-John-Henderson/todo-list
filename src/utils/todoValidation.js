// Validation rules shared by every input that accepts user text.
// React escapes text when rendering, so these rules focus on keeping
// stored data clean and within sensible limits.

export const TODO_TITLE_MAX_LENGTH = 100;
export const SEARCH_MAX_LENGTH = 50;
export const EMAIL_MAX_LENGTH = 254;
export const PASSWORD_MAX_LENGTH = 128;

// Collapse runs of whitespace and strip control characters so titles are
// saved in a consistent, printable form
export function sanitizeText(text) {
  return String(text ?? '')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Returns an error message, or an empty string when the title is valid
export function getTodoTitleError(title) {
  const cleanTitle = sanitizeText(title);

  if (cleanTitle === '') {
    return 'Please enter a todo title.';
  }
  if (cleanTitle.length > TODO_TITLE_MAX_LENGTH) {
    return `Todo titles can be at most ${TODO_TITLE_MAX_LENGTH} characters.`;
  }
  return '';
}

export function isValidTodoTitle(title) {
  return getTodoTitleError(title) === '';
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function getLoginErrors({ email, password }) {
  const errors = {};
  const cleanEmail = email.trim();

  if (cleanEmail === '') {
    errors.email = 'Please enter your email address.';
  } else if (
    cleanEmail.length > EMAIL_MAX_LENGTH ||
    !EMAIL_PATTERN.test(cleanEmail)
  ) {
    errors.email = 'Please enter a valid email address.';
  }

  if (password === '') {
    errors.password = 'Please enter your password.';
  } else if (password.length > PASSWORD_MAX_LENGTH) {
    errors.password = `Passwords can be at most ${PASSWORD_MAX_LENGTH} characters.`;
  }

  return errors;
}
