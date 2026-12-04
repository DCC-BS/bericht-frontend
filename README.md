# Bericht Generator (Frontend)

<div align="center">
  <img src="_imgs/home.png" alt="Home Screenshot" width="200" style="margin: 10px;"/>
  <img src="_imgs/report.png" alt="Report Screenshot" width="200" style="margin: 10px;"/>
  <img src="_imgs/complaint.png" alt="Complaint Screenshot" width="200" style="margin: 10px;"/>
  <img src="_imgs/draw.png" alt="Draw Screenshot" width="200" style="margin: 10px;"/>
</div>

Bericht Generator is a modern web application for creating comprehensive reports with multimedia content. Built with Nuxt 4 and TypeScript, it provides an intuitive interface for recording complaints, capturing evidence, and generating professional reports. This repository contains only the frontend code; the backend is available at [DCC-BS/bericht-backend](https://github.com/DCC-BS/bericht-backend).

![GitHub Actions Workflow Status](https://img.shields.io/github/actions/workflow/status/DCC-BS/bericht-frontend/ci.yml)
[![Checked with Biome](https://img.shields.io/badge/Checked_with-Biome-60a5fa?style=flat&logo=biome)](https://biomejs.dev)

## Features

- **Audio Recording**: Record complaints with automatic speech-to-text transcription
- **Image Capture**: Take photos and annotate them with drawing tools
- **Text Composition**: Create detailed text-based complaint entries
- **Interactive Drawing**: Annotate images with brush tools, colors, and eraser functionality
- **Location & GPS Integration**: Capture precise location data with interactive maps and automatic GPS positioning
- **Report Management**: Organize complaints into structured reports
- **Document Export**: Generate DOCX documents and email exports
- **Drag & Drop Interface**: Reorder complaint items within reports
- **PWA Support**: Progressive Web App capabilities for mobile usage
- **Multilingual Support**: Available in German and English

## Technology Stack

- **Framework**: [Nuxt 4](https://nuxt.com/) with TypeScript and the Composition API
- **UI Framework**: [Nuxt UI 4](https://ui.nuxt.com/) with Tailwind CSS 4
- **Shared DCC layers**: [DCC-BS/nuxt-layers](https://github.com/DCC-BS/nuxt-layers) – backend communication, health check, logger, feedback control, app config
- **Drawing Engine**: [Konva.js](https://konvajs.org/) with Vue Konva
- **Maps & Location**: [Leaflet](https://leafletjs.com/) with OpenStreetMap and Nominatim for geocoding
- **Audio Processing**: MediaRecorder API with FFmpeg for format conversion
- **Storage**: IndexedDB (reports stay on the device)
- **Internationalization**: Nuxt I18n (`i18n/locales/{de,en}.json`)
- **Document Generation**: Docx.js for Word document creation
- **Toolchain**: [mise](https://mise.jdx.dev/) · [Bun](https://bun.sh/) · [varlock](https://varlock.dev/) (env validation & secrets) · [Biome](https://biomejs.dev/) · [Vitest](https://vitest.dev/)

## Setup

### Prerequisites

- [mise](https://mise.jdx.dev/getting-started.html)
- Access to the `DCC-KI` vault in [Proton Pass](https://proton.me/pass) for dev secrets (`mise run pass-login`)

### Installation

```bash
mise trust && mise install
```

`mise install` installs the pinned toolchain (Bun, Node, varlock, pass-cli), installs the npm packages and generates the Nuxt types.

### Environment Configuration

Environment variables are declared and validated with varlock:

| File                                             | Purpose                                                          |
| ------------------------------------------------ | ---------------------------------------------------------------- |
| [`.env.schema`](.env.schema)                     | `APP_MODE` (`dev`, `ci`, `build`, `prod`) and derived flags      |
| [`.env.buildtime.schema`](.env.buildtime.schema) | Build-time layer selection                                       |
| [`.env.runtime.schema`](.env.runtime.schema)     | Runtime variables (`NUXT_API_URL`, `DUMMY`, logger, feedback, …) |
| [`.env.dev.schema`](.env.dev.schema)             | Dev secrets from Proton Pass                                     |

Defaults work for local development; to override a value, create a `.env` file (git-ignored).

## Development

```bash
mise run dev     # dev server on http://localhost:3000 (backend expected on http://localhost:8000)
mise run dummy   # dev server with dummy backend responses, no backend needed
```

To run the backend services locally, either start the [backend](https://github.com/DCC-BS/bericht-backend) with `mise run dev` there, or start the containers (LLM, Whisper, backend) with:

```bash
mise run docker:up
```

## Testing & Linting

| Task                     | Description                      |
| ------------------------ | -------------------------------- |
| `mise run test`          | Unit tests (Vitest)              |
| `mise run test:coverage` | Unit tests with coverage report  |
| `mise run tsc`           | Type checking (vue-tsc)          |
| `mise run check`         | Lint and format with Biome (fix) |
| `mise run ci-check`      | Biome in CI mode (no changes)    |

Run `mise tasks` for the full list.

## Docker Deployment

The Dockerfile builds on the shared [`dcc-docker-images/mise`](https://github.com/DCC-BS/dcc-docker-images) base image and ships a minimal runtime (Node + varlock) as a non-root user. varlock validates the environment on start-up (`APP_MODE=prod`).

```bash
docker build -t bericht-frontend .
docker run -p 3000:3000 \
  -e NUXT_API_URL=http://bericht-backend:8000 \
  -e NUXT_FEEDBACK_GITHUB_TOKEN=... \
  bericht-frontend
```

The full stack (nginx, frontend, backend, LLM, Whisper) is defined in [`docker/`](docker/) and can be started with `mise run docker:prod`. Images are published to GHCR via the `Build and Publish Docker Image` workflow.

## Project Architecture

```
app/
 ├─ assets/          - CSS
 ├─ components/      - Vue components (complaints, drawing, map, navigation)
 ├─ composables/     - Composition functions (useXxx)
 ├─ models/          - Domain models
 ├─ pages/           - Routes
 ├─ plugins/         - Nuxt plugins (DI service registration, Konva)
 ├─ services/        - Service classes and IndexedDB queries
 └─ utils/           - Framework-agnostic helpers (docx, email, client id)
server/
 ├─ api/             - API routes proxying the backend (stt, title, send)
 └─ utils/           - Backend handler and dummy data
shared/types/        - Types shared between app and server
i18n/locales/        - Translations
tests/unit/          - Unit tests
docker/              - Docker Compose stack and nginx config
```

## Key Features

### Audio Recording

- Real-time audio visualization during recording
- Automatic conversion to MP3 format
- Background recording support for PWA
- Speech-to-text integration

### Image Drawing

- Multi-touch gesture support (pinch to zoom, pan)
- Brush and eraser tools with customizable sizes
- Color picker with preset colors
- Touch-optimized interface for mobile devices

### Location & GPS Features

- Automatic GPS positioning with animated loading states
- Interactive map with draggable markers for precise location adjustment
- Reverse geocoding to convert coordinates to readable addresses
- OpenStreetMap integration with tile layer support
- Debounced API calls to prevent rate limiting
- Cross-platform geolocation support with error handling

### Report Generation

- Drag and drop reordering of complaint items
- Export to DOCX format with embedded images
- Email export functionality
- Structured complaint organization
- Location data included in reports

## Browser Support

- Modern browsers with ES2020+ support
- MediaRecorder API for audio recording
- Canvas API for drawing functionality
- Touch events for mobile interaction
- HTML5 Geolocation API for GPS positioning
- WebGL support for map rendering
## License

[MIT](LICENSE) © Data Competence Center Basel-Stadt

<a href="https://www.bs.ch/schwerpunkte/daten/databs/schwerpunkte/datenwissenschaften-und-ki"><img src="https://github.com/DCC-BS/.github/blob/main/_imgs/databs_log.png?raw=true" alt="DCC Logo" width="200" /></a>

Datenwissenschaften und KI <br>
Developed with ❤️ by DCC - Data Competence Center
