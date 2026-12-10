const API_KEY = '283a264f6d7281890eafa2a764d202c8393c3691954265e3ac72eeffdd27d3db'; 

const hoy = new Date().toISOString().split('T')[0];
const url = `https://apiv3.apifootball.com/?action=get_events&from=${hoy}&to=${hoy}&APIkey=${API_KEY}`;

// Variable global accesible por otros scripts
let partidosGlobales = [];

document.getElementById('fecha-actual').innerText = new Date().toLocaleDateString('es-CL', {
    weekday: 'long', day: 'numeric', month: 'long'
});

async function cargarDatos() {
    const loadingIndicator = document.getElementById('loading');
    const contenedor = document.getElementById('contenedor-partidos');

    try {
        const respuesta = await fetch(url);
        if (!respuesta.ok) throw new Error(`Error HTTP: ${respuesta.status}`);
        
        const datos = await respuesta.json();
        loadingIndicator.classList.add('hidden');

        if (datos.error) {
            contenedor.innerHTML = `<p class="text-red-400 text-center col-span-full">❌ Error de la API: ${datos.message}</p>`;
            return;
        }

        partidosGlobales = Array.isArray(datos) ? datos : [];
        renderizarPartidos(partidosGlobales);

    } catch (error) {
        loadingIndicator.classList.add('hidden');
        contenedor.innerHTML = `<p class="text-red-400 text-center col-span-full">🚨 Error: ${error.message}</p>`;
    }
}

function renderizarPartidos(listaDePartidos) {
    const contenedor = document.getElementById('contenedor-partidos');
    contenedor.innerHTML = ''; 

    if (listaDePartidos.length === 0) {
        contenedor.innerHTML = `
            <div class="col-span-full text-center p-8 bg-slate-800 rounded-xl border border-slate-700">
                <p class="text-slate-400">No se encontraron partidos que coincidan con la búsqueda.</p>
            </div>
        `;
        return;
    }

    const escudoRespaldo = 'https://cdn-icons-png.flaticon.com/512/53/53283.png';

    listaDePartidos.forEach(partido => {
        let estadoBadge = '';
        if (partido.match_status === 'Finished') {
            estadoBadge = `<span class="bg-slate-700 text-slate-300 text-xs px-2 py-1 rounded">Finalizado</span>`;
        } else if (partido.match_status === 'Live') {
            estadoBadge = `<span class="bg-red-500/20 text-red-400 text-xs px-2 py-1 rounded animate-pulse font-bold">EN VIVO</span>`;
        } else {
            estadoBadge = `<span class="bg-emerald-500/20 text-emerald-400 text-xs px-2 py-1 rounded">Prog: ${partido.match_time}</span>`;
        }

        const escudoLocal = partido.team_home_badge || escudoRespaldo;
        const escudoVisita = partido.team_away_badge || escudoRespaldo;
        const logoLiga = partido.league_badge || escudoRespaldo;

        const tarjetaHtml = `
            <div class="bg-slate-800 border border-slate-700/60 rounded-xl p-5 hover:border-emerald-500/40 transition-all duration-300 hover:-translate-y-1 shadow-lg flex flex-col justify-between">
                <div>
                    <div class="flex justify-between items-start gap-2 mb-4">
                        <div class="flex items-center gap-2.5 overflow-hidden">
                            <img src="${logoLiga}" alt="Liga" class="w-6 h-6 object-contain shrink-0" 
                                 onerror="this.onerror=null; this.src='${escudoRespaldo}';">
                            <div class="overflow-hidden">
                                <p class="text-xs font-semibold text-emerald-400 truncate uppercase tracking-wider">${partido.league_name}</p>
                                <p class="text-[10px] text-slate-400 truncate">${partido.country_name}</p>
                            </div>
                        </div>
                        ${estadoBadge}
                    </div>

                    <div class="space-y-3 my-4">
                        <div class="flex justify-between items-center">
                            <div class="flex items-center gap-3 truncate pr-4">
                                <img src="${escudoLocal}" alt="${partido.match_hometeam_name}" 
                                     class="w-6 h-6 object-contain shrink-0 bg-slate-900/30 p-0.5 rounded"
                                     onerror="this.onerror=null; this.src='${escudoRespaldo}';">
                                <span class="font-medium text-slate-200 truncate">${partido.match_hometeam_name}</span>
                            </div>
                            <span class="font-bold text-lg text-white bg-slate-900/50 px-2.5 py-0.5 rounded border border-slate-700/40">${partido.match_hometeam_score || '0'}</span>
                        </div>

                        <div class="flex justify-between items-center">
                            <div class="flex items-center gap-3 truncate pr-4">
                                <img src="${escudoVisita}" alt="${partido.match_awayteam_name}" 
                                     class="w-6 h-6 object-contain shrink-0 bg-slate-900/30 p-0.5 rounded"
                                     onerror="this.onerror=null; this.src='${escudoRespaldo}';">
                                <span class="font-medium text-slate-200 truncate">${partido.match_awayteam_name}</span>
                            </div>
                            <span class="font-bold text-lg text-white bg-slate-900/50 px-2.5 py-0.5 rounded border border-slate-700/40">${partido.match_awayteam_score || '0'}</span>
                        </div>
                    </div>
                </div>

                <div class="mt-4 pt-3 border-t border-slate-700/50">
                    <button onclick="abrirEstadisticas('${partido.match_id}')" 
                            class="w-full bg-slate-700/50 hover:bg-emerald-600 hover:text-white text-slate-300 text-xs font-semibold py-2 px-4 rounded-lg transition-colors duration-200 cursor-pointer">
                        Ver Análisis Estadístico
                    </button>
                </div>
            </div>
        `;
        contenedor.innerHTML += tarjetaHtml;
    });
}

document.getElementById('buscador').addEventListener('input', (evento) => {
    const textoBusqueda = evento.target.value.toLowerCase();
    const partidosFiltrados = partidosGlobales.filter(partido => {
        const liga = partido.league_name.toLowerCase();
        const pais = partido.country_name.toLowerCase();
        return liga.includes(textoBusqueda) || pais.includes(textoBusqueda);
    });
    renderizarPartidos(partidosFiltrados);
});

cargarDatos();