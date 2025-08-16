function task13(hourlySalary,hours){
    hourlySalary.toNumber
    hours.toNumber
    let salary = hourlySalary* hours
    return `Sizning maoshingiz: ${salary} so'm`
}
let hours = prompt("Necha soat ishladingiz?")
let hourlySalary = prompt("Bir soatiga qanchadan to'lashadi?")
alert(task13(hourlySalary,hours))
