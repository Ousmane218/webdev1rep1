let content = document.getElementById("content");

document.getElementById("loadBtn").addEventListener("click", async () => {
    let id = document.getElementById("userSelect").value;

    if (!id) return content.innerHTML = "<p class='error'>Select a user</p>";

    content.innerHTML = "Loading profile...";

    try {
        let user = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then(r => r.json());

        content.innerHTML = `
            <div class="profile">
                <h2>${user.name}</h2>
                <p>Email: ${user.email}</p>
                <p>Phone: ${user.phone}</p>
                <p>Website: ${user.website}</p>
                <p>Company: ${user.company.name}</p>
            </div>
            <p>Loading posts...</p>
        `;

        let posts = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`).then(r => r.json());

        posts.forEach(p => {
            content.innerHTML += `
                <div class="post">
                    <h4>${p.title}</h4>
                    <p>${p.body}</p>
                </div>`;
        });

    } catch {
        content.innerHTML = "<p class='error'>Could not load data</p>";
    }
});
