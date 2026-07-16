const dateTarget = new Date("July 19, 2026 00:00:00").getTime();

function updateCountdown() {


    // Masa sekarang
    const now = new Date().getTime();


    // Beza masa
    const distance = dateTarget - now;



    // Jika countdown tamat
    if (distance <= 0) {


        document.getElementById("timer").innerHTML =
        `
        <div class="date-ready">
            ❤️
            <br>
            It's Date Time!
            <br>
            See You Soon
        </div>
        `;


        return;

    }



    // Kiraan masa

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );


    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) 
        / (1000 * 60 * 60)
    );


    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) 
        / (1000 * 60)
    );


    const seconds = Math.floor(
        (distance % (1000 * 60)) 
        / 1000
    );



    // Paparkan

    document.getElementById("timer").innerHTML =

    `
    <div class="time-box">

        <span>${days}</span>
        <small>Days</small>

    </div>


    <div class="time-box">

        <span>${hours}</span>
        <small>Hours</small>

    </div>


    <div class="time-box">

        <span>${minutes}</span>
        <small>Minutes</small>

    </div>


    <div class="time-box">

        <span>${seconds}</span>
        <small>Seconds</small>

    </div>
    `;



}



// Run setiap saat

setInterval(updateCountdown, 1000);


// Run terus bila page buka

updateCountdown();