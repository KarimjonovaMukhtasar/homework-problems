function task17(a,b,c){
    a.toNumber
    b.toNumber
    c.toNumber
    let avg = (a + b + c) / 3
    return `Kiritilgan sonlar o'rta arifmetigi : ${avg}`
}
let input = prompt("Uchta sonni probel bilan ajratib kiriting")
let [a,b,c] = input.split(" ").map(Number);
alert(task17(a,b,c))