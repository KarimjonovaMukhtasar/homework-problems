function task14(number1, number2){
    number1.toNumber
    number2.toNumber
    if (number1 > number2){
        return `${number1} katta ${number2} dan`
    }
    else if (number2 > number1){
        return `${number2} katta ${number1} dan`
    }
    else{
        return "Bu ikki son bir-biriga teng"
    }
}
let number1 = prompt("1-sonni kiriting")
let number2 = prompt("2-sonni kiriting")
alert(task14(number1,number2))