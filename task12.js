function task12(age,type){
    age.toNumber
    if (age >= 18){
        return `Siz ${type} mashina haydashingiz mumkin`
    }
    else{
        return `Siz ${age} yoshingizda hech qanday mashina hayday olmaysiz`
    }
}
let age = prompt("Yoshingizni kiriting")
let type = prompt('Mashina turini kiriting')
alert(task12(age,type))