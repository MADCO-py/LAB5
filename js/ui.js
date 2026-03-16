function showLoading(){

document.getElementById("state").innerHTML = `
<div class="spinner"></div>
`;

}

function clearState(){

document.getElementById("state").innerHTML = "";

}

function showError(retryFunction){

document.getElementById("state").innerHTML = `
<p>Error cargando datos</p>
<button class="retry">Reintentar</button>
`;

document.querySelector(".retry").onclick = retryFunction;

}

function showEmpty(){

document.getElementById("posts").innerHTML = "<p>No hay resultados</p>";

}

function renderPosts(posts){

const container = document.getElementById("posts");

container.innerHTML = posts.map(post=>`

<div class="card">

<h3>${post.title}</h3>

<p>${post.body}</p>

</div>

`).join("");

}