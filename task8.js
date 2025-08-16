function task8(Celsius){
    let temp = Number(Celsius)
    let Fahrenheit = (temp * 9/5) + 32
    return Fahrenheit
}
let Celsius = prompt("Darajani Selsiy shkalada kiriting")
let result = task8(Celsius)
alert(`${Celsius} C = ${result} F`)