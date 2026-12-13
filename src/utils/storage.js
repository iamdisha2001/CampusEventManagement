
export const getData = (key, fallback = []) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
};

export const saveData = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};
