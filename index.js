let inizialeTab1 = 0;
let inizialeTab2 = 0;

function updateDisplay() {
    document.getElementById("tab1").innerText = inizialeTab1;
    document.getElementById("tab2").innerText = inizialeTab2;
    currentWinner();
}


function add1Home() { inizialeTab1 += 1; updateDisplay(); }
function add2Home() { inizialeTab1 += 2; updateDisplay(); }
function add3Home() { inizialeTab1 += 3; updateDisplay(); }


function add1Guest() { inizialeTab2 += 1; updateDisplay(); }
function add2Guest() { inizialeTab2 += 2; updateDisplay(); }
function add3Guest() { inizialeTab2 += 3; updateDisplay(); }


function resetAll() {
    inizialeTab1 = 0;
    inizialeTab2 = 0;
    updateDisplay();
}


function currentWinner() {
    let hHome = document.getElementById("hHome");
    let hGuest = document.getElementById("hGuest");

    hHome.style.border = "none";
    hGuest.style.border = "none";

    if (inizialeTab1 > inizialeTab2) {
        hHome.style.border = "3px solid red";
    } else if (inizialeTab1 < inizialeTab2) {
        hGuest.style.border = "3px solid red";
    } else {
        hHome.style.border = "3px solid yellow";
        hGuest.style.border = "3px solid yellow";
    }
}
