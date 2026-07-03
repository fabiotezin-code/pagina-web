let likes = 0;
let deslikes = 0;

const btnLike = document.getElementById("like");
const btnDeslike = document.getElementById("deslike");

const likesSpan = document.getElementById("likes");
const deslikesSpan = document.getElementById("deslikes");

btnLike.addEventListener("click", function () {
    likes++;
    likesSpan.textContent = likes;
});

btnDeslike.addEventListener("click", function () {
    deslikes++;
    deslikesSpan.textContent = deslikes;
});