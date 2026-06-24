// date logic
function fulldate() {

    let months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

    let date = document.querySelector('.date')
    let today = new Date()
    date.textContent = `Date:${today.getDate()}/${months[today.getMonth()]}/${today.getFullYear()}`
}
fulldate()

// time logic
function gettime() {
    setInterval(() => {
        let time = document.querySelector('.time')
        let wish = document.querySelector('.morning')

        let now = new Date()
        let hour = now.getHours()
        let min = now.getMinutes().toString().padStart(2, '0')
        let sec = now.getSeconds().toString().padStart(2, '0')

        let real = now.getHours()
        hour = real % 12
        hour = hour ? hour : 12


        let ampm = ''
        if (real >= 12) {
            ampm = 'PM'
        } else {
            ampm = 'AM'
        }

        if (real < 12) {
            wish.innerHTML = 'GOOD MORNING'
        } else if (real >= 12 && real < 17) {
            wish.innerHTML = 'GOOD AFTERNOON'
        } else if (real >= 17 && real <= 20) {
            wish.innerHTML = 'GOOD EVENING'
        } else {
            wish.innerHTML = 'GOOD NIGHT'
        }
        time.textContent = `${hour.toString().padStart(2, '0')}:${min}:${sec} ${ampm}`
    }, 1000);

}
gettime()

// apilogic
function weatherdata() {
    let form = document.querySelector('form')
    let input = document.querySelector('.userlocation')
    let submit = document.querySelector('.icon')
    let celcius = document.querySelector('.data1')
    let select = document.querySelector('.popular')
    let minideg = document.querySelector('.minideg')
    let condition = document.querySelector('.data2')
    let current = document.querySelector('.current')
    let air = document.querySelector('.air')
    let drop = document.querySelector('.drop')
    let p1 = document.querySelector('.p1')
    let p2 = document.querySelector('.p2')
    let cityes = document.querySelector('.citys')
    let feel = document.querySelector('.feels')
    let hourly = document.querySelectorAll('.card')
    let today = document.querySelectorAll('.today')
    let days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

    form.addEventListener('submit', function (e) {
        e.preventDefault()
        let ans = select.value
        let city = input.value.trim()
        async function abc() {
            // console.log('fetching data');
            try {
                const use = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=e7fbaced941c4b74a0b112118262703&q=${city || ans}&days=7`)
                if (!use.ok) {
                    throw new Error(`error fetching${use.status}`)
                }
                const data = await use.json()
                // console.log(data)
console.log(getComputedStyle(document.querySelector('.infos')).visibility)
console.log(getComputedStyle(document.querySelector('.infos')).opacity)
                celcius.textContent = data.current.temp_c+'°c'
                minideg.textContent = data.current.temp_c
                condition.textContent = data.current.condition.text
                current.textContent = data.current.condition.text
                air.textContent = `💨:${data.current.wind_mph} Mph`
                p1.textContent = `💨:${data.current.wind_mph} Mph`
                drop.textContent = `💧:${data.current.humidity} %`
                p2.textContent = `💧:${data.current.humidity} %`
                cityes.textContent = `City:${data.location.name}`;
                feel.textContent = `Feels like ${data.current.feelslike_c}°`

                today.forEach((card, indx) => {
                    if (!data.forecast.forecastday[indx]) return
                    let apiday = data.forecast.forecastday[indx].date
                    let dayname = days[new Date(apiday).getDay()]

                    let temp = card.querySelector('.weekstemp')
                    let day = card.querySelector('.weeks')
                    let weather = card.querySelector('.weeksweather')

                    temp.textContent = data.forecast.forecastday[indx].day.avgtemp_c + "°"
                    weather.textContent = data.forecast.forecastday[indx].day.condition.text
                    if (indx === 0) {
                        day.textContent = 'Today'
                        card.style.border = "1px solid #d3d3d3"
                        card.style.borderRadius = "12px";
                    } else {
                        day.textContent = dayname
                    }

                })
                hourly.forEach((card, index) => {
                    let hoursdata = data.forecast.forecastday[0].hour[index + 13]

                    let c = card.querySelector('.hourly-temp')
                    let hw = card.querySelector('.hourly-weather')

                    c.textContent = hoursdata.temp_c + "°"
                    hw.textContent = hoursdata.condition.text
                })




            }
            catch (error) {
                console.warn(error)
                alert("Something went wrong")
            }
            input.value = ''
        }
        abc()
    })
}
weatherdata()













