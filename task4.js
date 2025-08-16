function task4(number){
    if (number % 2 == 0){
        return "Siz JUFT son kiritdingiz"
    }
    else {
        return "Siz TOQ son kiritdingiz"
    }
}
var number = prompt("Sonni kiriting>>> ")
alert(task4(Number(number)))