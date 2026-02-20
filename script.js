function identifyAge(){
    let age = Number(prompt("How old are you"));


    if(age == 18){
    document.getElementById("result").innerHTML = "You just became an Adult";
}
    else if (age >= 13 && age < 20 ){
    document.getElementById("result").innerHTML = "You are a teenager";
}
    else if (age <= 5 ){
    document.getElementById("result").innerHTML = "You are a toddler";
}
    else if (age < 13){
    document.getElementById("result").innerHTML = "You are a pre teen";
}
    else if (age > 50) {
    document.getElementById("result").innerHTML = "You are old";
}
    else {
    document.getElementById("result").innerHTML = "You are middle-aged";
}
}
document.getElementById("age").addEventListener("click", identifyAge); 