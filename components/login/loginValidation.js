export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(value) {
  const trimmed = value.trim();
  if (!trimmed) {
    return "Please enter your email address.";
  }
  if (trimmed.length > 254) {
    return "Email address must be 254 characters or fewer.";
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return "Please enter a valid email address (for example, name@example.com).";
  }
  return "";
}

export function validatePassword(value) {
  if (!value) {
    return "Please enter your password.";
  }
  if (value.length < 8) {
    return "Password must be at least 8 characters long.";
  }
  if (value.length > 128) {
    return "Password must be 128 characters or fewer.";
  }
  return "";
}

export function validateForm(email, password) {
  const nextErrors = {};
  const emailError = validateEmail(email);
  const passwordError = validatePassword(password);

  if (emailError) {
    nextErrors.email = emailError;
  }
  if (passwordError) {
    nextErrors.password = passwordError;
  }
  return nextErrors;
}
