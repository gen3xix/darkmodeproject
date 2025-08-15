const darkmode = document.getElementById("darkmode");
darkmode.addEventListener("click", function() {
    document.body.classList.toggle("darkmode");

    if(document.body.classList.contains("darkmode")){
        darkmode.textContent="Switch to light mode";
    }
    else{
        darkmode.textContent="Switch to dark mode";
    }
} );