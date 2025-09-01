export function getFromLocal(item) {
  return localStorage.getItem(item);
}

export function saveToLocal(key, value) {
  localStorage.setItem(key, value);
}
