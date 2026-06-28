// ======================================
// URL DE LA API
// ======================================

const API_URL = "https://script.google.com/macros/s/AKfycbymeEgAM8T-WUbUV1ep5PriBRZwyURAMQBBKaFsYlKZ3HUq_Torh7VAM4bTE40T3nij5g/exec";

// ======================================
// HORARIOS
// ======================================

async function obtenerHorarios(){

    const respuesta = await fetch(API_URL + "?action=horarios");

    return await respuesta.json();

}

// ======================================
// COSTOS
// ======================================

async function obtenerCostos(){

    const respuesta = await fetch(API_URL + "?action=costos");

    return await respuesta.json();

}

// ======================================
// PROMOCIONES
// ======================================

async function obtenerPromociones(){

    const respuesta = await fetch(API_URL + "?action=promociones");

    return await respuesta.json();

}
// ======================================
// CONSULTAR MEMBRESÍA
// ======================================

async function obtenerCliente(telefono){

    const respuesta = await fetch(
        API_URL + "?action=cliente&telefono=" + telefono
    );

    return await respuesta.json();

}