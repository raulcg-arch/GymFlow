function mostrarHorarios(horarios){

    const chat = document.getElementById("chat");

    chat.innerHTML = "";

    horarios.forEach(horario=>{

        chat.innerHTML += `

            <div class="tarjeta">

                <h3>${horario.Clase}</h3>

                <p>📅 ${horario.Día}</p>

                <p>🕒 ${horario.Hora}</p>

                <p>👤 ${horario.Instructor}</p>

            </div>

        `;

    });

}