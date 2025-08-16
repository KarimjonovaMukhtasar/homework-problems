function task3(age){
    if (age < 18){
        return "Siz voyaga yetmagansiz"
    }
    else{
        return "Siz voyaga yetgansiz"
    }
}
let age = prompt("Yoshni kiriting")
alert(task3(age))