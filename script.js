let num = Math.floor(Math.random() * 100);
let tried = 0;

function checkd() {
    if (document.getElementById("answer").value == num) {
        document.getElementById("demo").textContent = "Good boy";
        tried = 0;
        num = Math.floor(Math.random() * 100);
        document.getElementById("demo3").textContent = "past guess: ";
    } else if (document.getElementById("answer").value > num) {
        document.getElementById("demo").textContent = "Try guess lower";
        tried++;
        document.getElementById("demo2").textContent = "Tried times: " + tried;
        document.getElementById("demo3").textContent += document.getElementById("answer").value + " Lower ";
    } else {
        document.getElementById("demo").textContent = "try guess higher";
        tried++;
        document.getElementById("demo2").textContent = "Tried times: " + tried;
        document.getElementById("demo3").textContent += document.getElementById("answer").value + " Higher ";
    }
}