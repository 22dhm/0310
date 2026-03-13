const url = "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&daily=temperature_2m_min,temperature_2m_max,sunrise,sunset&timezone=Europe%2FBerlin"
fetch(url)
    .then(response => response.json())
    .then(json => {
        const r = new Date(json.daily.sunrise[0])
        const s = new Date(json.daily.sunset[0])
        document.getElementById("datum").innerHTML = json.daily.time[0]
        document.getElementById("napKel").innerHTML = `${r.getHours()}:${r.getMinutes()}`
        document.getElementById("napNyug").innerHTML = `${s.getHours()}:${s.getMinutes()}`
        document.getElementById("minH").innerHTML = json.daily.temperature_2m_min[0]
        document.getElementById("maxH").innerHTML = json.daily.temperature_2m_max[0]
})