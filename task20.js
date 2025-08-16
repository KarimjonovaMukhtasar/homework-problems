function task20(a,b,c){
    let result = Math.max(a,b,c);
    return `Ushbu sonlar orasidagi eng kattasi: ${result}`;
}
let input = prompt("Uchta sonlarni probel bilan ajratib kiriting")
let [a,b,c] = input.split(" ").map(Number);
alert(task20(a,b,c))