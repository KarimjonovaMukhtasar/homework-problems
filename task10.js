function task10(speed){
    speed.toNumber
   if (speed < 50){
    return "Internet sekin"
   }
   else if(speed >= 50 && speed < 100){
    return "Internet o'rtacha"
   }
   else{
    return "Internet juda tez"
   }
}
let speed = prompt("Internet tezligini kiriting")
alert(task10(speed))