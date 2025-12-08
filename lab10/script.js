const grid = document.getElementById("product-grid");

fetch("https://jsonplaceholder.typicode.com/photos?_limit=9")
    .then(res => res.json())
    .then(data => {
        data.forEach(item => {
            const card = document.createElement("div");
            card.className = "card";
            card.innerHTML = `
                <img src="${item.thumbnailUrl}" alt="">
                <h3>${item.title.substring(0, 20)}...</h3>
                <button onclick="goToDetail(${item.id})">View Details</button>
            `;
            grid.appendChild(card);
        });
    });

function goToDetail(id) {
    window.location.href = `detail.html?id=${id}`;
}
