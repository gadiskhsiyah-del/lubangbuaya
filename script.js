function tampilWaktu() {
    const waktu = new Date();
    document.getElementById("waktu").innerHTML =
        waktu.toLocaleDateString() + " - " + waktu.toLocaleTimeString();
}

setInterval(tampilWaktu, 1000);