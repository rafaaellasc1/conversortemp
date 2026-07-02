function calcular(){
    let celsius, total;
celsius=parseFloat(document.getElementById("txtgrau").value);
total=(celsius*1.8)+32;
resultado.innerHTML=("A temperatura em Fahrenheit é: ") + total;

}