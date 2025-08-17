import "./styles.css";
import rainImage from "./rain.png";
import sunnyImage from "./clear-sunny.png";
import clarNightImage from "./clear-night.png";
import cloudyImage from "./cloudy.png";
import partlyCloudyNight from "./partly-cloudy-night.png";
import partlyCloudyDay from "./partly-cloudy-day.png";

const input = document.querySelector("input");
const search = document.querySelector("button");
const container = document.querySelector(".container");
const msg = document.querySelector(".message");
search.addEventListener("click", () => {
  fetchWeatherData(input.value);
});

async function fetchWeatherData(city) {
  const weather_data = await fetch(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?key=MTCXE36JPGDLYRJM2QZHGZXAB`,
    { mode: "cors" }
  );
  if (!weather_data.ok) {
    container.setAttribute("style", "display: none");
    input.classList.add("error");
    console.log(input);
  } else {
    container.setAttribute("style", "display: block");
    input.classList.remove("error");
    jsonWeatherData(weather_data);
  }
}

const today = new Date();
async function jsonWeatherData(weather_data) {
  const json_data = await weather_data.json();
  const place = document.querySelector(".condition h3");
  place.textContent = json_data.resolvedAddress;
  const date = document.querySelector(".date");
  const month = today.toLocaleDateString("en-GB", {
    timeZone: `${json_data.timezone}`,
    month: "short",
  });
  const day = today.toLocaleDateString("en-GB", {
    timeZone: `${json_data.timezone}`,
    day: "numeric",
  });
  const time = today.toLocaleString("en-GB", {
    timeZone: `${json_data.timezone}`,
    hour: "2-digit",
    minute: "2-digit",
  });
  date.textContent = month + " " + day + " " + " " + time;
  display(".condition h2", json_data.currentConditions.conditions, "");
  display(".feels", json_data.currentConditions.feelslike, "\u00B0F");
  display(".humidity", json_data.currentConditions.humidity, "%");
  display(".visibility", json_data.currentConditions.visibility, "");
  display(".wind_speed", json_data.currentConditions.windspeed, "mph");
  display(".uv_index", json_data.currentConditions.uvindex, "");
  display(".temp_now", json_data.currentConditions.temp, "\u00B0F");
  display_img(json_data, time);
}

function display(selector, data, unit) {
  const element = document.querySelector(`${selector}`);
  element.textContent = data + unit;
}

function display_img(json_data, time) {
  const element = document.querySelector("img");
  time = parseInt(time[0] + time[1]);
  if (json_data.currentConditions.conditions === "Rain, Overcast") {
    element.src = rainImage;
  } else if (json_data.currentConditions.conditions === "Overcast") {
    element.src = cloudyImage;
  } else if (
    json_data.currentConditions.conditions === "Clear" &&
    time >= 6 &&
    time <= 18
  ) {
    element.src = sunnyImage;
  } else if (
    json_data.currentConditions.conditions === "Clear" &&
    (time <= 6 || time >= 18)
  ) {
    element.src = clarNightImage;
  } else if (
    json_data.currentConditions.conditions === "Partially cloudy" &&
    (time >= 18 || time <= 6)
  ) {
    element.src = partlyCloudyNight;
  } else if (
    json_data.currentConditions.conditions === "Partially cloudy" &&
    time >= 6 &&
    time <= 18
  ) {
    element.src = partlyCloudyDay;
  }
}
