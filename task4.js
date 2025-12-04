function ReverseNum() {
    
    let num = document.getElementById("num").value;
    let resultDiv = document.getElementById("Reverse_num");

   

    num = Number(num); 

    let n = Math.abs(num);     
    let Reverse_num = 0;      

    while (n > 0) {
        let digit = n % 10;
        Reverse_num = Reverse_num * 10 + digit;
        n = Math.floor(n / 10);
    }
    Reverse_num = Math.sign(num) * Reverse_num;

  
    resultDiv.innerHTML = "Reversed Number: " + Reverse_num;
}
