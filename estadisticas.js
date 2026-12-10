const STATS_API_KEY = '283a264f6d7281890eafa2a764d202c8393c3691954265e3ac72eeffdd27d3db';

async function abrirEstadisticas(matchId) {
    const modal = document.getElementById('modal-estadisticas');
    const tituloEquipos = document.getElementById('modal-equipos');
    const cuerpoModal = document.getElementById('modal-cuerpo');

    // Buscamos el partido de forma segura dentro de la lista que guardó app.js
    const partido = partidosGlobales.find(p => p.match_id === matchId);
    const local = partido ? partido.match_hometeam_name : 'Local';
    const visitante = partido ? partido.match_awayteam_name : 'Visitante';

    // Abrir inmediatamente el modal y poner estado de carga
    modal.classList.remove('hidden');
    tituloEquipos.innerText = `${local} vs ${visitante}`;
    cuerpoModal.innerHTML = `
        <div class="text-center py-12 text-emerald-400 animate-pulse font-medium">
            ⏳ Analizando métricas del partido...
        </div>
    `;

    const urlStats = `https://apiv3.apifootball.com/?action=get_statistics&match_id=${matchId}&APIkey=${STATS_API_KEY}`;

    try {
        const respuesta = await fetch(urlStats);
        if (!respuesta.ok) throw new Error('Error al conectar con la API');

        const datos = await respuesta.json();

        // Si no hay estadísticas cargadas aún por el proveedor para ese partido
        if (datos.error || !datos[matchId] || !datos[matchId].statistics) {
            cuerpoModal.innerHTML = `
                <div class="text-center py-8 text-slate-400 text-sm">
                     No hay estadísticas detalladas disponibles para este partido todavía.
                </div>
            `;
            return;
        }

        const listaEstadisticas = datos[matchId].statistics;
        cuerpoModal.innerHTML = ''; // Quitar indicador de carga

        listaEstadisticas.forEach(stat => {
            const valLocal = parseInt(stat.home) || 0;
            const valVisitante = parseInt(stat.away) || 0;
            const total = valLocal + valVisitante;

            const porcLocal = total > 0 ? (valLocal / total) * 100 : 50;
            const porcVisitante = total > 0 ? (valVisitante / total) * 100 : 50;

            const filaHtml = `
                <div class="space-y-2">
                    <div class="flex justify-between items-center text-sm font-semibold px-1">
                        <span class="text-emerald-400">${stat.home}</span>
                        <span class="text-slate-300 text-xs font-medium uppercase tracking-wider">${stat.type}</span>
                        <span class="text-cyan-400">${stat.away}</span>
                    </div>
                    <div class="w-full h-2.5 bg-slate-900 rounded-full flex overflow-hidden border border-slate-700/30">
                        <div class="bg-emerald-500 transition-all duration-500" style="width: ${porcLocal}%"></div>
                        <div class="bg-cyan-500 transition-all duration-500" style="width: ${porcVisitante}%"></div>
                    </div>
                </div>
            `;
            cuerpoModal.innerHTML += filaHtml;
        });

    } catch (error) {
        cuerpoModal.innerHTML = `
            <div class="text-center py-8 text-red-400 text-sm">
                 Error al cargar estadísticas: ${error.message}
            </div>
        `;
    }
}

function cerrarModal() {
    document.getElementById('modal-estadisticas').classList.add('hidden');
}

// Cerrar al hacer clic fuera del cuadro gris
document.getElementById('modal-estadisticas').addEventListener('click', (e) => {
    if (e.target === document.getElementById('modal-estadisticas')) {
        cerrarModal();
    }
});