function calcola(){
    const num =document.getElementById("num").value; 
    const divisori = [];
    for (let i = 1; i <= num; i++){
        if (num % i == 0){
            divisori.push(i);
        }
    }
    let primo = "";
    if (divisori.length == 2){
        primo = "<br>Il numero è primo";
        stampa("I divisori sono: " + divisori + primo);
    } 
    else{
        primo = "<br>Il numero non è primo";
        stampa2("I divisori sono: " + divisori + primo);
    }
    
}
function stampa(testo){
    const p = document.getElementById("po");
    p.innerHTML = testo;
    p.style.backgroundColor = "red";
}
function stampa2(testo){
    const p = document.getElementById("po");
    p.innerHTML = testo;
    p.style.backgroundColor = "white";
}
