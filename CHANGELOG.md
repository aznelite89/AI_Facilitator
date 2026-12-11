# Changelog

## 2026-12-11

### Added
- Retry Gemini requests up to 2 times on 500, 502 and 503 errors

### Fixed
- Pin pnpm to 10.34.10 so the server starts on Render

### Changed
- Render start command is now `node src/index.js`
