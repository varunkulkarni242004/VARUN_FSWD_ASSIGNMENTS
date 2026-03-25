async function getWeather() {
  const city = document.getElementById("city").value
  const status = document.getElementById("status")
  const weather = document.getElementById("weather")

  weather.innerHTML = ""
  status.innerHTML = "Loading..."

  try {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=215d78b39c26f75bbaa82d5589cc6748`)
    if (!res.ok) throw new Error()
    const data = await res.json()

    status.innerHTML = ""
    weather.innerHTML = `
      <h2>${data.name}</h2>
      <p>${data.weather[0].main}</p>
      <p>${data.main.temp} °C</p>
    `
  } catch {
    status.innerHTML = "Error fetching data"
  }
}