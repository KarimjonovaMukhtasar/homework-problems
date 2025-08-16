function task1(number1, number2){
    let num1= Number(number1)
    let num2= Number(number2)
    console.log(num1+num2)
    return num1 + num2;
}
let number1 = prompt("Enter the first Number >>> ")
let number2 = prompt("Enter the second Number >>> ")
let result = task1(number1,number2)
alert(`Ikki sonning yig'indisi =  ${result}`);
