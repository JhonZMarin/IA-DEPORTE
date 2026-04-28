let analyses = JSON.parse(localStorage.getItem("analyses")) || [];

function saveAnalysis(data) {
    analyses.unshift(data);
    localStorage.setItem("analyses", JSON.stringify(analyses));
}