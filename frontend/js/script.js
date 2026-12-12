const languageSelect = document.querySelector("#language");

function applyLanguage(language) {
  document.documentElement.lang = language;

  document.querySelectorAll("[data-en][data-hi]").forEach((element) => {
    element.textContent = element.dataset[language];
  });

  try {
    localStorage.setItem("krishiInsightLanguage", language);
  } catch {
    // The page still works if browser storage is unavailable.
  }
}

if (languageSelect) {
  let savedLanguage = "en";

  try {
    savedLanguage = localStorage.getItem("krishiInsightLanguage") || "en";
  } catch {
    // Use English if browser storage is unavailable.
  }

  languageSelect.value = savedLanguage;
  applyLanguage(savedLanguage);

  languageSelect.addEventListener("change", () => {
    applyLanguage(languageSelect.value);
  });
}

const STORAGE_KEYS = {
  farmDetails: "krishiInsightFarmDetails",
  history: "krishiInsightHistory",
};

const form = document.querySelector("#crop-details-form");
const detailsContainer = document.querySelector("#submitted-details");
const locationButton = document.querySelector("#use-location");

function showMessage(container, message, type = "info") {
  if (!container) return;

  let messageElement = container.querySelector(".js-message");

  if (!messageElement) {
    messageElement = document.createElement("p");
    messageElement.className = "js-message";
    messageElement.setAttribute("role", "status");
    container.prepend(messageElement);
  }

  messageElement.dataset.type = type;
  messageElement.textContent = message;
}

function readStoredData(key, fallback) {
  try {
    const value = sessionStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function saveStoredData(key, value) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

/* Location permission button */
if (locationButton) {
  let locationStatus = document.querySelector("#location-status");

  if (!locationStatus) {
    locationStatus = document.createElement("p");
    locationStatus.id = "location-status";
    locationStatus.setAttribute("role", "status");
    locationStatus.setAttribute("aria-live", "polite");
    locationButton.insertAdjacentElement("afterend", locationStatus);
  }

  locationButton.addEventListener("click", () => {
    if (!navigator.geolocation) {
      locationStatus.textContent =
        "Location detection is unavailable in this browser. Enter your village, town, or district manually.";
      return;
    }

    locationStatus.textContent = "Requesting location permission…";
    locationButton.disabled = true;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coordinates = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };

        const saved = saveStoredData("krishiInsightCoordinates", coordinates);
        if (saved) loadWeather(coordinates);

        locationStatus.textContent = saved
          ? `Location detected: ${coordinates.latitude.toFixed(4)}, ${coordinates.longitude.toFixed(4)}. Please enter your village or district in the location field too.`
          : "Location detected, but it could not be saved. Please enter your village or district manually.";

        locationButton.disabled = false;
      },
      () => {
        locationStatus.textContent =
          "Location wasn’t shared. You can continue by entering your village, town, or district manually.";
        locationButton.disabled = false;
      },
      { enableHighAccuracy: false, timeout: 10000 }
    );
  });
}

/* Farm details form */
if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const submitButton = form.querySelector('[type="submit"]');

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Sending details…";
    }

    showMessage(form, "Sending your farm details to the server…");

    try {
      const response = await fetch("http://localhost:3000/api/recommendations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
  location: form.elements.location.value.trim(),
  soilType: form.elements.soilType.value,
  soilPh: form.elements.soilPh.value,
  plantingSeason: form.elements.plantingSeason.value,
  waterAvailability: form.elements.waterAvailability.value,
  }),
      });

      const responseText = await response.text();

if (!responseText) {
  throw new Error(`Server returned an empty response (HTTP ${response.status}).`);
}

let result;

try {
  result = JSON.parse(responseText);
} catch {
  throw new Error(`Server returned non-JSON data (HTTP ${response.status}).`);
}


      if (!response.ok) {
        throw new Error(result.error || "Could not send farm details.");
      }

    const farmDetails = {
  ...result.farmDetails,
  plantingSeason: form.elements.plantingSeason.value,
  waterAvailability: form.elements.waterAvailability.value,
  coordinates: readStoredData("krishiInsightCoordinates", null),
  submittedAt: new Date().toISOString(),
};

      const history = readStoredData(STORAGE_KEYS.history, []);
      history.unshift(farmDetails);

      const detailsSaved = saveStoredData(
        STORAGE_KEYS.farmDetails,
        farmDetails
      );

      saveStoredData(STORAGE_KEYS.history, history.slice(0, 10));

      if (!detailsSaved) {
        throw new Error("Details were received but could not be saved in this browser.");
      }

      window.location.href = "results.html";
    } catch (error) {
      showMessage(form, error.message, "error");

      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = "Get crop suggestions";
      }
    }
  });
}

/* Results page: safely show the submitted details */
if (detailsContainer) {
  const farmDetails = readStoredData(STORAGE_KEYS.farmDetails, null);
  detailsContainer.replaceChildren();

  if (!farmDetails) {
    showMessage(
      detailsContainer,
      "No farm details found. Go to Farm details and submit the form first."
    );
  } else {
    addDetail(detailsContainer, "Location", farmDetails.location);

    if (farmDetails.soilType) {
      addDetail(detailsContainer, "Soil type", farmDetails.soilType);
    }

    if (farmDetails.soilPh) {
      addDetail(detailsContainer, "Soil pH", farmDetails.soilPh);
    }

    if (farmDetails.coordinates) {
      addDetail(
        detailsContainer,
        "Detected coordinates",
        `${farmDetails.coordinates.latitude.toFixed(4)}, ${farmDetails.coordinates.longitude.toFixed(4)}`
      );
    }

    showMessage(
      detailsContainer,
      "Your details were received. Crop suggestions are still being developed."
    );
  }
}

function addDetail(container, label, value) {
  const row = document.createElement("p");
  const labelElement = document.createElement("strong");

  labelElement.textContent = `${label}: `;
  row.append(labelElement, document.createTextNode(value));
  container.append(row);
}

/* Dashboard: show submitted farm details and recent entries */
/* Dashboard charts: summarize entries saved in this browser session */
if (window.location.pathname.endsWith("/history.html")) {
  const savedHistory = readStoredData(STORAGE_KEYS.history, []);
  const latestDetails = readStoredData(STORAGE_KEYS.farmDetails, null);

  const entries = Array.isArray(savedHistory) ? [...savedHistory] : [];

  // Show the latest entry even if an older save has no history list.
  if (entries.length === 0 && latestDetails) {
    entries.push(latestDetails);
  }

  const submissionsStat = document.querySelector("#stat-submissions");
  const locationsStat = document.querySelector("#stat-locations");
  const phStat = document.querySelector("#stat-ph");

  const locationChart = document.querySelector("#chart-locations");
  const soilChart = document.querySelector("#chart-soils");
  const phChart = document.querySelector("#chart-ph");

  const locations = new Map();
  const soilTypes = new Map();
  const phEntries = [];

  entries.forEach((entry) => {
    const location = String(entry.location || "").trim();
    const soilType = String(entry.soilType || "").trim();
    const soilPh = Number.parseFloat(entry.soilPh);

    if (location) {
      const key = location.toLowerCase();
      const savedLocation = locations.get(key);
      locations.set(key, {
        label: savedLocation?.label || location,
        value: (savedLocation?.value || 0) + 1,
      });
    }

    if (soilType) {
      const key = soilType.toLowerCase();
      const savedSoil = soilTypes.get(key);
      soilTypes.set(key, {
        label: savedSoil?.label || soilType,
        value: (savedSoil?.value || 0) + 1,
      });
    }

    if (Number.isFinite(soilPh) && soilPh >= 0 && soilPh <= 14) {
      phEntries.push({
        label: location || "Farm entry",
        value: soilPh,
      });
    }
  });

  if (submissionsStat) {
    submissionsStat.textContent = String(entries.length);
  }

  if (locationsStat) {
    locationsStat.textContent = String(locations.size);
  }

  if (phStat) {
    phStat.textContent = String(phEntries.length);
  }

  function drawBars(container, items, emptyMessage, scaleMaximum = null) {
    if (!container) return;

    container.replaceChildren();

    if (items.length === 0) {
      const message = document.createElement("p");
      message.className = "chart-empty";
      message.textContent = emptyMessage;
      container.append(message);
      return;
    }

    const largestValue =
      scaleMaximum || Math.max(...items.map((item) => item.value), 1);

    items.forEach((item) => {
      const row = document.createElement("div");
      row.className = "bar-row";

      const label = document.createElement("span");
      label.className = "bar-label";
      label.textContent = item.label;

      const track = document.createElement("div");
      track.className = "bar-track";
      track.setAttribute("aria-hidden", "true");

      const fill = document.createElement("div");
      fill.className = "bar-fill";
      const percentage = Math.min((item.value / largestValue) * 100, 100);
      fill.style.setProperty("--bar-value", `${percentage}%`);
      track.append(fill);

      const value = document.createElement("span");
      value.className = "bar-value";
      value.textContent = String(item.displayValue ?? item.value);

      row.append(label, track, value);
      container.append(row);
    });
  }

  const locationItems = [...locations.values()].sort(
    (first, second) => second.value - first.value
  );

  const soilItems = [...soilTypes.values()].sort(
    (first, second) => second.value - first.value
  );

  const phItems = phEntries.map((entry) => ({
    label: entry.label,
    value: entry.value,
    displayValue: entry.value.toFixed(1),
  }));

  drawBars(
    locationChart,
    locationItems,
    "No location entries yet. Submit farm details to build this chart."
  );

  drawBars(
    soilChart,
    soilItems,
    "No soil types have been entered yet."
  );

  drawBars(
    phChart,
    phItems,
    "No valid soil pH values have been entered yet.",
    14
  );
}

/* Load local weather from Open-Meteo */
async function loadWeather(coordinates) {
  const status = document.querySelector("#weather-status");
  const temperature = document.querySelector("#weather-temperature");
  const humidity = document.querySelector("#weather-humidity");
  const rain = document.querySelector("#weather-rain");

  if (!status || !temperature || !humidity || !rain) return;

  if (
    !coordinates ||
    !Number.isFinite(coordinates.latitude) ||
    !Number.isFinite(coordinates.longitude)
  ) {
    status.textContent =
      "Use the location button to get nearby weather. Weather needs coordinates.";
    return;
  }

  status.textContent = "Loading nearby weather…";

  try {
    const params = new URLSearchParams({
      latitude: coordinates.latitude,
      longitude: coordinates.longitude,
      current: "temperature_2m,relative_humidity_2m",
      daily: "precipitation_sum",
      forecast_days: "1",
      timezone: "auto",
    });

    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?${params}`
    );

    if (!response.ok) {
      throw new Error("Weather service is temporarily unavailable.");
    }

    const data = await response.json();
    const currentTemperature = data.current?.temperature_2m;
    const currentHumidity = data.current?.relative_humidity_2m;
    const forecastRain = data.daily?.precipitation_sum?.[0];

    temperature.textContent =
      Number.isFinite(currentTemperature)
        ? `${currentTemperature.toFixed(1)} °C`
        : "Unavailable";

    humidity.textContent =
      Number.isFinite(currentHumidity)
        ? `${currentHumidity}%`
        : "Unavailable";

    rain.textContent =
      Number.isFinite(forecastRain)
        ? `${forecastRain.toFixed(1)} mm`
        : "Unavailable";

    status.textContent = data.current?.time
      ? `Nearby forecast · Updated ${data.current.time}`
      : "Nearby forecast loaded.";
  } catch (error) {
    status.textContent =
      "Weather could not be loaded. Check your internet connection and try again.";
    temperature.textContent = "—";
    humidity.textContent = "—";
    rain.textContent = "—";
  }
}

/* Reuse coordinates saved by the location button */
const savedWeatherCoordinates = readStoredData(
  "krishiInsightCoordinates",
  null
);

if (savedWeatherCoordinates) {
  loadWeather(savedWeatherCoordinates);
}
