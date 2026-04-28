const view = document.getElementById("view");

function navigate(page) {
    if (page === "dashboard") view.innerHTML = dashboardView();
    if (page === "analysis") view.innerHTML = analysisView();
    if (page === "players") view.innerHTML = playersView();
}

function runAnalysis() {

    loader(true);

    setTimeout(() => {

        loader(false);

        const result = {
            players: Math.floor(Math.random() * 22) + 1,
            accuracy: Math.random() * 100,
            intensity: Math.random() * 100,
            possession: Math.random() * 100,
            pressure: Math.random() * 100
        };

        saveAnalysis(result);

        toast("Análisis completado");

        navigate("dashboard");

    }, 2000);
}

function viewDetail(index) {
    view.innerHTML = detailView(index);
}

function generateInsights(data) {

    let insights = [];

    if (data.accuracy < 70)
        insights.push("⚠️ Baja precisión de pases: se recomienda trabajar en la coordinación del equipo.");

    if (data.intensity > 80)
        insights.push("🔥 Alta intensidad: riesgo de fatiga, considerar rotaciones.");

    if (data.possession < 50)
        insights.push("📉 Baja posesión: el equipo no controla el juego.");

    if (data.pressure < 40)
        insights.push("❌ Baja presión: el rival tiene demasiada libertad.");

    if (insights.length === 0)
        insights.push("✅ Buen rendimiento general del equipo.");

    return insights;
}

function calculateScore(data) {
    return (
        data.accuracy * 0.3 +
        data.intensity * 0.2 +
        data.possession * 0.3 +
        data.pressure * 0.2
    ).toFixed(1);
}

function avg(field) {
    if (analyses.length === 0) return 0;
    return (analyses.reduce((sum, a) => sum + a[field], 0) / analyses.length).toFixed(1);
}

window.navigate = navigate;
window.viewDetail = viewDetail;

navigate("dashboard");