let ciudad = document.getElementById("ciudad");
let btn = document.getElementById("btn-consulta");
let estado = document.getElementById("estado");
let clima = document.getElementById("clima");

btn.addEventListener("click", async () => {
    try {
        clima.textContent = "";
        estado.textContent = "Buscando...";
        let nuevaCiudad = ciudad.value.trim();
        if (nuevaCiudad === "") {
            estado.textContent = "Por favor, ingresá una ciudad.";
            return;
        }
        let response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${nuevaCiudad}&count=1`);
        if (!response.ok) {
            throw new Error("Error en la conexión con el servidor de geolocalización.");
        }
        let ciudadSeleccionada = await response.json();

        if (!ciudadSeleccionada.results || ciudadSeleccionada.results.length === 0) {
            estado.textContent = "Ciudad no encontrada.";
            return;
        }

        let datosCiudad = ciudadSeleccionada.results[0];
        let latitud = datosCiudad.latitude;
        let longitud = datosCiudad.longitude;
        let nombreCientifico = datosCiudad.name;

        let response_temp = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitud}&longitude=${longitud}&current_weather=true`);
        
        if (!response_temp.ok) {
            throw new Error("Error en el servidor del clima.");
        }
        
        let temp = await response_temp.json();
        let temperaturaActual = temp.current_weather.temperature;

        estado.textContent = "";
        clima.innerHTML = `
            <h3>${nombreCientifico}</h3>
            <p>Temperatura actual: <b>${temperaturaActual}°C</b></p>
        `;

    } catch (error) {
        estado.textContent = "Ocurrió un error al procesar la solicitud.";
        console.error(error);
    }
});