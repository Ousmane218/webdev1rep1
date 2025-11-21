// Task 2.1
document.getElementById("loadPostBtn").addEventListener("click", () => {
    let div = document.getElementById("postContainer");
    div.innerHTML = "Loading...";
    fetch("https://jsonplaceholder.typicode.com/posts/1")
        .then(r => r.json())
        .then(p => div.innerHTML = `<h3>${p.title}</h3><p>${p.body}</p>`)
        .catch(() => div.innerHTML = "Error loading post");
});


// Task 2.2
document.getElementById("loadUsersBtn").addEventListener("click", () => {
    let box = document.getElementById("usersContainer");
    box.innerHTML = "Loading users...";
    fetch("https://jsonplaceholder.typicode.com/users?_limit=5")
        .then(r => r.json())
        .then(users => {
            box.innerHTML = "";
            users.forEach(u => {
                box.innerHTML += `
                    <div class="user-card">
                        <p><strong>${u.name}</strong></p>
                        <p>Email: ${u.email}</p>
                        <p>Phone: ${u.phone}</p>
                    </div>`;
            });
        })
        .catch(() => box.innerHTML = "Error loading users");
});


// Task 2.3
document.getElementById("searchPostBtn").addEventListener("click", async () => {
    let id = document.getElementById("postIdInput").value;
    let box = document.getElementById("searchResult");

    if (!id) return box.innerHTML = "Enter a valid ID.";

    box.innerHTML = "Searching...";

    try {
        let res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
        if (!res.ok) throw new Error();
        let p = await res.json();
        box.innerHTML = `<h3>${p.title}</h3><p>${p.body}</p>`;
    } catch {
        box.innerHTML = "Post not found.";
    }
});
