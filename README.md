# grafana-datasources-app

Grafana data sources app plugin with a Go backend.

## Development

1. Install frontend dependencies with `npm install`.
2. Build the frontend with `npm run build` (or use `npm run dev` to watch for changes).
3. Build the backend with `mage -v build:linux`.
4. Start Grafana with `npm run server`.

Run frontend tests with `npm run test:ci` and backend tests with `go test ./...`.
