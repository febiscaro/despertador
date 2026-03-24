export function required(value) {
  return value && String(value).trim().length > 0;
}

export function minLength(value, size) {
  return value && String(value).length >= size;
}
