function card(title, value) {
    return `
        <div class="card">
            <h3>${title}</h3>
            <p>${value}</p>
        </div>
    `;
}

function toast(message) {
    const div = document.createElement("div");
    div.className = "toast";
    div.innerText = message;

    document.body.appendChild(div);
    setTimeout(() => div.remove(), 3000);
}

function loader(show = true) {
    let l = document.getElementById("globalLoader");

    if (show) {
        if (!l) {
            l = document.createElement("div");
            l.id = "globalLoader";
            l.innerHTML = `<div class="spinner"></div>`;
            document.body.appendChild(l);
        }
    } else {
        if (l) l.remove();
    }
}

function metric(title, value, description, rawValue) {

    const color = getColor(rawValue);

    return `
        <div class="card">
            <h3>${title}</h3>
            <h2 style="color:${color}">${value}</h2>
            <p style="font-size: 13px; opacity: 0.7;">
                ${description}
            </p>
        </div>
    `;
}

function getColor(value) {
    if (value >= 70) return "green";
    if (value >= 40) return "orange";
    return "red";
}