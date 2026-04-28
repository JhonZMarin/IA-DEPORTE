function dashboardView() {
    return `
        <h1>Dashboard</h1>

        <div class="grid">
            ${card("Análisis", analyses.length)}
            ${card("Jugadores Promedio", avg("players"))}
            ${card("Precisión Promedio", avg("accuracy") + "%")}
        </div>

        <h2>Historial</h2>
        ${historyList()}
    `;
}

function historyList() {
    if (analyses.length === 0) return "<p>No hay análisis</p>";

    return analyses.map((a, i) => `
        <div class="card" onclick="viewDetail(${i})">
            Jugadores: ${a.players} | Precisión: ${a.accuracy.toFixed(1)}%
        </div>
    `).join("");
}

function analysisView() {
    return `
        <h1>Nuevo Análisis</h1>
        <button onclick="runAnalysis()">Analizar Partido</button>
        <div class="loader-text">🤖 Analizando patrones tácticos...</div>
    `;
}

function playersView() {
    return `
        <h1>Jugadores</h1>
        <p>Próximamente análisis individual</p>
    `;
}

function detailView(index) {
    const a = analyses[index];

    const score = calculateScore(a);
    const insights = generateInsights(a);

    return `
        <h1>📊 Análisis Inteligente</h1>

        <div class="card">
            <h2>Score General</h2>
            <h1>${score}/100</h1>
        </div>

        ${metric("Precisión de pases", a.accuracy.toFixed(1) + "%",
        "Nivel de efectividad en los pases.", a.accuracy)}

        ${metric("Intensidad", a.intensity.toFixed(1) + "%",
        "Carga física del equipo.", a.intensity)}

        ${metric("Posesión", a.possession.toFixed(1) + "%",
        "Control del balón.", a.possession)}

        ${metric("Presión", a.pressure.toFixed(1) + "%",
        "Capacidad de recuperación del balón.", a.pressure)}

        <h2>🧠 Recomendaciones</h2>

        <div class="card">
            ${insights.map(i => `<p>${i}</p>`).join("")}
        </div>

        <button onclick="navigate('dashboard')">Volver</button>
    `;
}