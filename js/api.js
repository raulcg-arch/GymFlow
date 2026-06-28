// ==============================
// CONFIGURACIÓN DE LA API
// ==============================

const API_URL = "https://script.google.com/macros/s/AKfycbymeEgAM8T-WUbUV1ep5PriBRZwyURAMQBBKaFsYlKZ3HUq_Torh7VAM4bTE40T3nij5g/exec";

// ==============================
// CONSULTAR HORARIOS
// ==============================

async function obtenerHorarios(){

    const respuesta = await fetch(API_URL + "?action=horarios");

    return await respuesta.json();

}