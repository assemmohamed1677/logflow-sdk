'use strict';

const DEFAULT_BASE_URL = 'http://localhost:4000';

let _config = null;

function init({ apiKey, appName, baseUrl = DEFAULT_BASE_URL }) {
  if (!apiKey || !appName) throw new Error('apiKey and appName are required');
  _config = { apiKey, appName, baseUrl };
}

async function log({ message, level = 'INFO' }) {
  if (!_config) throw new Error('Call logflow.init() first');

  const { apiKey, appName, baseUrl } = _config;
  const url = `${baseUrl}/api/applications/${appName}/logs`;

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
    },
    body: JSON.stringify({ message, level }),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || `Request failed with status ${res.status}`);
  }

  return res.json();
}

// Convenience methods
const info = (message) => log({ message, level: 'INFO' });
const warn = (message) => log({ message, level: 'WARN' });
const error = (message) => log({ message, level: 'ERROR' });

module.exports = { init, log, info, warn, error };
