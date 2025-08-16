function task9(moisture){
    moisture.toNumber
    if (moisture >= 0 && moisture < 30 ){
        return "Havo juda quruq"
    }
    else if (moisture >= 30 && moisture < 60){
        return "Havo qulay"
    }
    else {
        return "Havo nam"
    }
}
let moisture = prompt("Havo namligini kiriting")
alert(task9(moisture))