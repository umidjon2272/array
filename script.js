



let arr = [];

while (true) {
    let input = prompt("Komandani kiriting");
    if (input === "stop") {
        break;
    }

    let parts = input.split(","); 
    let command = parts[0];
    let value = parts[1];

    if (command === "add" && value) {
        arr.push(value);
        console.log(arr);
    } 
    else if (command === "del" && value) {
        arr = arr.filter(item => item !== value);
        console.log( arr);
    } 
    else {
       
    }
}
