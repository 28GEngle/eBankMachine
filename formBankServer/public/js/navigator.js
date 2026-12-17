buttonA = document.getElementById("buttonA") ? document.getElementById("buttonA") : null
buttonB = document.getElementById("buttonB") ? document.getElementById("buttonB") : null
buttonC = document.getElementById("buttonC") ? document.getElementById("buttonC") : null
buttonD = document.getElementById("buttonD") ? document.getElementById("buttonD") : null

window.addEventListener("keydown", (event) => {
    if (event.key != "F12") {
        event.preventDefault()
    }

    switch (event.code) {
        case "KeyA":
            if (buttonA) buttonA.click();
            break;
        case "KeyB":
            if (buttonB) buttonB.click();
            break;
        case "KeyC":
            if (buttonC) buttonC.click();
            break;
        case "KeyD":
            if (buttonD) buttonD.click();
            break;
        }
})

