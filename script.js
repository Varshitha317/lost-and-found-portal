const items = [
    { title: "Black Wallet", type: "lost", desc: "Lost near library" },
    { title: "Phone", type: "found", desc: "Found in classroom 204" },
    { title: "ID Card", type: "lost", desc: "Lost in parking area" },
    { title: "Water Bottle", type: "found", desc: "Found near cafeteria" }
];

function displayItems(list) {
    const container = document.getElementById("itemsContainer");
    container.innerHTML = "";

    list.forEach(item => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `
            <h3>${item.title}</h3>
            <p><b>Type:</b> ${item.type}</p>
            <p>${item.desc}</p>
        `;
        container.appendChild(div);
    });
}

displayItems(items);

function filterItems(type) {
    if (type === "all") displayItems(items);
    else displayItems(items.filter(i => i.type === type));
}

document.getElementById("searchInput").addEventListener("keyup", e => {
    const text = e.target.value.toLowerCase();
    const filtered = items.filter(i => 
        i.title.toLowerCase().includes(text) ||
        i.desc.toLowerCase().includes(text)
    );
    displayItems(filtered);
});
