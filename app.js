if ('geolocation' in navigator) {
  navigator.geolocation.watchPosition(position => {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;
    document.getElementById("status").innerText = 
      `Localização atual: ${lat.toFixed(5)}, ${lon.toFixed(5)}`;

    // Simula quilometragem
    let kmEl = document.getElementById("km");
    let km = parseFloat(kmEl.innerText);
    km += 0.1; // incrementa km
    kmEl.innerText = km.toFixed(1);
  });
} else {
  document.getElementById("status").innerText = "GPS não suportado neste dispositivo.";
}