const searchInput = document.getElementById("searchInput");

const modal = document.getElementById("modal");

const openModal = document.getElementById("openModal");

const closeModal = document.getElementById("closeModal");

const submitPost = document.getElementById("submitPost");


async function loadPosts(){

try{

showLoading();

const posts = await getPosts();

clearState();

renderPosts(posts);

}
catch(e){

showError(loadPosts);

}

}


searchInput.addEventListener("input", async (e)=>{

const text = e.target.value;

if(text.length === 0){

loadPosts();

return;

}

const posts = await searchPosts(text);

if(posts.length === 0){

showEmpty();

}else{

renderPosts(posts);

}

});


openModal.onclick = ()=>{

modal.classList.remove("hidden");

};

closeModal.onclick = ()=>{

modal.classList.add("hidden");

};


submitPost.onclick = async ()=>{

const title = document.getElementById("titleInput").value;

const body = document.getElementById("bodyInput").value;

await createPost(title,body);

modal.classList.add("hidden");

loadPosts();

};


loadPosts();