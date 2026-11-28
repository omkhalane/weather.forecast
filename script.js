const WEATHER_API = "https://api.open-meteo.com/v1/forecast";
const CITY_API = "https://geocoding-api.open-meteo.com/v1/search";
const $ = (selector) => document.querySelector(selector);

const userTab = $("[data-userWeather]");
const searchTab = $("[data-searchWeather]");
const searchForm = $("[data-searchForm]");
const searchInput = $("[data-searchInput]");
const userInfo = $(".userInfoContainer");
const grantAccess = $(".grantLocationContainer");
const loading = $(".loadingContainer");
const errorBox = $(".errorContainer");
const suggestions = document.createElement("ul");
suggestions.hidden = true;
searchForm.appendChild(suggestions);

let currentTab = userTab;
let weatherController;
let searchController;
let searchTimer;
let locationRequest = 0;

function setState(state, message = "") {
    userInfo.classList.toggle("active", state === "weather");
    grantAccess.classList.toggle("active", state === "grant");
    loading.classList.toggle("active", state === "loading");
    errorBox.classList.toggle("active", state === "error");
    errorBox.textContent = message;
}

function clearSuggestions() {
    clearTimeout(searchTimer);
    searchController?.abort();
    suggestions.replaceChildren();
    suggestions.hidden = true;
}

function switchTab(tab) {
    if (currentTab === tab) return;
    weatherController?.abort();
    locationRequest++;
    clearSuggestions();
    currentTab.classList.remove("currentTab");
    currentTab = tab;
    currentTab.classList.add("currentTab");
    searchForm.classList.toggle("active", tab === searchTab);
    setState("idle");
    if (tab === userTab) restoreLocation();
}

async function fetchJson(endpoint, params, signal) {
    const url = new URL(endpoint);
    url.search = new URLSearchParams(params);
    const response = await fetch(url, { signal });
    if (!response.ok) throw new Error("Weather service unavailable. Please try again.");
    const data = await response.json();
    if (data.error) throw new Error(data.reason || "Request failed.");
    return data;
}

function validCoordinates(location) {
    return Number.isFinite(location?.lat) && Math.abs(location.lat) <= 90 &&
        Number.isFinite(location?.lon) && Math.abs(location.lon) <= 180;
}

function restoreLocation() {
    let location;
    try { location = JSON.parse(sessionStorage.getItem("userCoordinates")); } catch {}
    if (validCoordinates(location)) fetchWeather(location);
    else setState("grant");
}

function weatherCondition(code, day) {
    if (code === 0) return ["Clear sky", day ? "☀️" : "🌙"];
    if (code === 1) return ["Mainly clear", day ? "🌤️" : "🌙"];
    if (code === 2) return ["Partly cloudy", "⛅"];
    if (code === 3) return ["Overcast", "☁️"];
    if ([45, 48].includes(code)) return ["Fog", "🌫️"];
    if ([51, 53, 55].includes(code)) return ["Drizzle", "🌦️"];
    if ([56, 57].includes(code)) return ["Freezing drizzle", "🌧️"];
    if ([61, 63, 65].includes(code)) return ["Rain", "🌧️"];
    if ([66, 67].includes(code)) return ["Freezing rain", "🌧️"];
    if ([71, 73, 75, 77].includes(code)) return ["Snow", "❄️"];
    if ([80, 81, 82].includes(code)) return ["Rain showers", "🌦️"];
    if ([85, 86].includes(code)) return ["Snow showers", "🌨️"];
    if ([95, 96, 99].includes(code)) return ["Thunderstorm", "⛈️"];
    return ["Weather unavailable", "☁️"];
}

function displayWeather(current, location) {
    const [description, icon] = weatherCondition(current.weather_code, current.is_day === 1);
    $("[data-cityName]").textContent = location.name || "Your location";
    const flag = $("[data-countryFlag]");
    const country = location.countryCode;
    if (typeof country === "string" && /^[a-z]{2}$/i.test(country)) {
        flag.src = "https://flagcdn.com/w80/" + country.toLowerCase() + ".png";
        flag.alt = country;
        flag.style.display = "inline-block";
    } else {
        flag.removeAttribute("src");
        flag.style.display = "none";
    }
    $("[data-weatherDesc]").textContent = description;
    const image = $("[data-weatherIcon]");
    image.src = "data:image/svg+xml," + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><text x="48" y="72" text-anchor="middle" font-size="64">' + icon + '</text></svg>'
    );
    image.alt = description;
    image.width = 96;
    image.height = 96;
    const format = (value, unit) => Number.isFinite(value) ? Math.round(value) + unit : "--";
    $("[data-temp]").textContent = format(current.temperature_2m, "°C");
    $("[data-windspeed]").textContent = format(current.wind_speed_10m, " km/h");
    $("[data-humidity]").textContent = format(current.relative_humidity_2m, "%");
    $("[data-clouds]").textContent = format(current.cloud_cover, "%");
}

async function fetchWeather(location) {
    if (!validCoordinates(location)) { setState("error", "Invalid location."); return; }
    weatherController?.abort();
    const controller = new AbortController();
    weatherController = controller;
    setState("loading");
    try {
        const data = await fetchJson(WEATHER_API, {
            latitude: location.lat,
            longitude: location.lon,
            current: "temperature_2m,relative_humidity_2m,cloud_cover,wind_speed_10m,weather_code,is_day",
            wind_speed_unit: "kmh",
            temperature_unit: "celsius",
            timezone: "auto"
        }, controller.signal);
        if (controller.signal.aborted) return;
        if (!data.current) throw new Error("No weather data found.");
        displayWeather(data.current, location);
        setState("weather");
    } catch (error) {
        if (!controller.signal.aborted) setState("error", error.message || "Unable to load weather.");
    }
}

function getLocation() {
    if (!navigator.geolocation) { setState("grant"); errorBox.textContent = "Geolocation is not supported. Search for a city instead."; errorBox.classList.add("active"); return; }
    const request = ++locationRequest;
    setState("loading");
    navigator.geolocation.getCurrentPosition(position => {
        if (request !== locationRequest || currentTab !== userTab) return;
        const location = { lat: position.coords.latitude, lon: position.coords.longitude };
        try { sessionStorage.setItem("userCoordinates", JSON.stringify(location)); } catch {}
        fetchWeather(location);
    }, () => {
        if (request !== locationRequest || currentTab !== userTab) return;
        setState("grant");
        errorBox.textContent = "Unable to access your location. Check permissions or search for a city.";
        errorBox.classList.add("active");
    }, { timeout: 12000, maximumAge: 300000 });
}

function cityLabel(city) {
    return [...new Set([city.name, city.admin1, city.country].filter(Boolean))].join(", ");
}

function selectCity(city) {
    searchInput.value = cityLabel(city);
    clearSuggestions();
    fetchWeather({ lat: city.latitude, lon: city.longitude, name: city.name, countryCode: city.country_code });
}

async function searchCities(query, submit = false) {
    searchController?.abort();
    const controller = new AbortController();
    searchController = controller;
    try {
        const data = await fetchJson(CITY_API, { name: query, count: 5, language: "en", format: "json" }, controller.signal);
        if (controller.signal.aborted || currentTab !== searchTab || searchInput.value.trim() !== query) return;
        const cities = data.results || [];
        suggestions.replaceChildren();
        if (!cities.length) {
            suggestions.hidden = true;
            if (submit) setState("error", "No matching city found.");
            return;
        }
        if (submit && cities.length === 1) { selectCity(cities[0]); return; }
        for (const city of cities) {
            const item = document.createElement("li");
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = cityLabel(city);
            button.addEventListener("click", () => selectCity(city));
            item.appendChild(button);
            suggestions.appendChild(item);
        }
        suggestions.hidden = false;
    } catch (error) {
        if (!controller.signal.aborted) {
            suggestions.hidden = true;
            if (submit) setState("error", error.message || "Unable to search cities.");
        }
    }
}

userTab.addEventListener("click", () => switchTab(userTab));
searchTab.addEventListener("click", () => switchTab(searchTab));
$("[data-grantAccess]").addEventListener("click", getLocation);
searchInput.addEventListener("input", () => {
    clearSuggestions();
    const query = searchInput.value.trim();
    if (query.length >= 3) searchTimer = setTimeout(() => searchCities(query), 350);
});
searchForm.addEventListener("submit", event => {
    event.preventDefault();
    clearSuggestions();
    const query = searchInput.value.trim();
    if (query.length < 2) { setState("error", "Enter at least two characters."); return; }
    searchCities(query, true);
});
restoreLocation();
