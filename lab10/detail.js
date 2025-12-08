const params = new URLSearchParams(window.location.search);
const id = params.get("id");

fetch(`https://jsonplaceholder.typicode.com/photos/${id}`)
    .then(res => res.json())
    .then(item => {
        document.getElementById("details").innerHTML = `
            <h2>${item.title}</h2>
            <img src="${item.url}" style="width:300px">
            <p>ID: ${item.id}</p>
        `;
    });
