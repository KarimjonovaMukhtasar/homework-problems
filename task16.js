function task16(spent){
    spent.toNumber
    if (spent > 500000){
        let payment = spent - (spent * 10 / 100)
        return `To'lov: ${payment} so'm `
    }
    else{
        return `To'lov: ${spent} so'm`
    }
}
let spent = prompt("Xarid summasini kiriting")
alert(task16(spent))