<p align="center">
  <img src="./images/weather-app.png" alt="Weather Forecast" width="120" />
</p>

<h1 align="center">Weather Forecast</h1>

<p align="center">
  A clean, responsive weather application for real-time conditions by location or city.
</p>

<p align="center">
  <a href="https://github.com/omkhalane/weather.forecast">
    <img src="https://img.shields.io/github/stars/omkhalane/weather.forecast?style=for-the-badge&logo=github&label=Stars" alt="GitHub stars" />
  </a>
  <img src="https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111827" alt="JavaScript" />
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/Open--Meteo-API-2A79C5?style=for-the-badge" alt="Open-Meteo API" />
  <img src="https://img.shields.io/badge/License-MIT-2563EB?style=for-the-badge" alt="MIT License" />
</p>

<p align="center">
  <a href="https://github.com/omkhalane/weather.forecast/issues">Issues</a>
  ·
  <a href="https://github.com/omkhalane/weather.forecast/pulls">Pull Requests</a>
</p>

---

## About

**Weather Forecast** is a lightweight weather application built with HTML, CSS, and vanilla JavaScript.

It provides current weather conditions for the user's location or a searched city, with a simple interface designed to stay fast, readable, and dependency-free.

## Features

- 🌍 Location-aware weather using the browser Geolocation API
- 🔎 City search with API-powered suggestions
- 🌡️ Current temperature and weather conditions
- 💨 Wind speed, humidity, and cloud coverage
- ⚡ Lightweight vanilla JavaScript implementation
- 📱 Responsive layout for desktop and mobile
- 💾 Session-based location persistence

## Preview

<p align="center">
  <img src="./images/weather-app.png" alt="Weather Forecast preview" width="760" />
</p>

## Architecture

The browser calls the [Open-Meteo weather API](https://open-meteo.com/en/docs) and [geocoding API](https://open-meteo.com/en/docs/geocoding-api) directly. No backend, API key, environment variable, or build step is required. Browser geolocation provides coordinates; city search provides city names and coordinates. GPS weather is labelled “Your location” because the geocoding API does not provide reverse geocoding.

## Tech Stack

| Layer | Technology |
| --- | --- |
| UI | HTML5, CSS3 |
| Client logic | Vanilla JavaScript |
| Weather and city search | Open-Meteo / GeoNames |
| Location | Browser Geolocation API |
| Persistence | `sessionStorage` |
| Hosting | GitHub Pages |

## Getting Started

```bash
git clone https://github.com/omkhalane/weather.forecast.git
cd weather.forecast
python3 -m http.server 8000
```

Open http://localhost:8000 in your browser. For GitHub Pages, choose **Settings → Pages → Deploy from a branch → main → / (root)**. No secrets or credentials are needed. Geolocation requires a secure context (HTTPS or localhost).

## Data attribution and limits

Weather data: [Open-Meteo](https://open-meteo.com/) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)); city data via GeoNames. The free hosted API is intended for non-commercial use and subject to [usage limits and terms](https://open-meteo.com/en/terms). This app displays current conditions; it does not yet display hourly or daily forecasts.

## License

This project is licensed under the [MIT License](./LICENSE).

## Connect

<p align="center">
  <a href="https://github.com/omkhalane" aria-label="GitHub" title="GitHub">
    <img src="https://cdn.simpleicons.org/github/181717" width="30" alt="" />
  </a>
  &nbsp;&nbsp;
  <a href="mailto:om.j.khalane@gmail.com" aria-label="Email" title="Email">
    <img src="https://cdn.simpleicons.org/gmail/EA4335" width="30" alt="" />
  </a>
  &nbsp;&nbsp;
  <a href="https://omkhalane.github.io" aria-label="Portfolio" title="Portfolio">
    <img src="https://cdn.simpleicons.org/googlechrome/2563EB" width="30" alt="" />
  </a>
  &nbsp;&nbsp;
  <a href="https://www.linkedin.com/in/omkhalane/" aria-label="LinkedIn" title="LinkedIn">
    <img src="https://cdn.simpleicons.org/linkedin/0A66C2" width="30" alt="" />
  </a>
</p>

<p align="center">
  Made with 💙 by <a href="https://github.com/omkhalane">@omkhalane</a>
</p>
