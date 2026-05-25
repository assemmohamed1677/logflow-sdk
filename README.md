# logflow-sdk

Simple SDK for sending logs to your logflow instance.

## Install

```bash
npm install logflow-sdk
```

## Usage

```js
const logflow = require('logflow-sdk');

logflow.init({
  apiKey: 'lf_your_api_key',
  appName: 'my-app',
  baseUrl: 'https://your-logflow-backend.com', // defaults to http://localhost:4000
});

// Send logs
await logflow.info('Server started on port 3000');
await logflow.warn('High memory usage detected');
await logflow.error('Database connection failed');

// Or use the generic method
await logflow.log({ message: 'Custom message', level: 'ERROR' });
```

## API

### `init({ apiKey, appName, baseUrl? })`
Initialize the SDK. Must be called before sending logs.

### `log({ message, level })`
Send a log. `level` must be `INFO`, `WARN`, or `ERROR`.

### `info(message)` / `warn(message)` / `error(message)`
Convenience wrappers around `log()`.

## Notes
- Requires Node.js 18+ (uses native `fetch`)
- Duplicate messages with the same level are deduplicated server-side (count incremented)
