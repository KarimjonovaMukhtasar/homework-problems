function task18(money,percentage, year){
    money.toNumber
    percentage.toNumber
    year.toNumber
    let result = ((money * percentage  * year) / 100)
    return `Result: ${result} so'm `
}
let money = prompt("Qancha pul qo'ymoqchisiz?")
let percentage = prompt("Yillik foiz stavkasini kiriting")
let year = prompt("Necha yil muddatga qo'ymoqchisiz?")
alert(task18(money,percentage,year))