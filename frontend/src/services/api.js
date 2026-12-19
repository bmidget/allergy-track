export async function apiFetch(path, options = {}) {
  const url = path.startsWith('/') ? `/api${path}` : `/api/${path}`;
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed with status ${response.status}`);
  }

  return response.json();
}

export function getHealth() {
  return apiFetch('/health');
}
