const arrows = document.querySelectorAll(".arrow");
const movieLists = document.querySelectorAll(".movie-list");

arrows.forEach((arrow, i) => {
  const itemNumber = movieLists[i].querySelectorAll("img").length;
  let clickCounter = 0;
  arrow.addEventListener("click", () => {
    const ratio = Math.floor(window.innerWidth / 270);
    clickCounter++;
    if (itemNumber - (4 + clickCounter) + (4 - ratio) >= 0) {
      movieLists[i].style.transform = `translateX(${
        movieLists[i].computedStyleMap().get("transform")[0].x.value - 300
      }px)`;
    } else {
      movieLists[i].style.transform = "translateX(0)";
      clickCounter = 0;
    }
  });

  console.log(Math.floor(window.innerWidth / 270));
});

//TOGGLE

const ball = document.querySelector(".toggle-ball");
const items = document.querySelectorAll(
  ".container,.movie-list-title,.navbar-container,.sidebar,.left-menu-icon,.toggle"
);

ball.addEventListener("click", () => {
  items.forEach((item) => {
    item.classList.toggle("active");
  });
  ball.classList.toggle("active");
});
const searchInput = document.getElementById("searchMovie");
const movieItems = document.querySelectorAll(".movie-list-item");

searchInput.addEventListener("keyup", function(){

const value = searchInput.value.toLowerCase();

movieItems.forEach(movie=>{

const title = movie
.querySelector(".movie-list-item-title")
.innerText
.toLowerCase();

if(title.includes(value)){
movie.style.display="block";
}else{
movie.style.display="none";
}

});

});
const allStars = document.querySelectorAll(".rating");

allStars.forEach(starGroup => {

const stars = starGroup.querySelectorAll(".star");

stars.forEach((star,index)=>{

star.addEventListener("click",()=>{

stars.forEach((s,i)=>{

if(i<=index){
s.classList.add("active");
}else{
s.classList.remove("active");
}

});

});

});

});
function watchTrailer(movie){

const url = 
"https://www.youtube.com/results?search_query="+movie;

window.open(url);

}
const modal = document.getElementById("movieModal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDescription");
const closeModal = document.querySelector(".close");

const detailButtons =
document.querySelectorAll(".details-button");

detailButtons.forEach(button=>{

button.addEventListener("click",function(){

const movie =
this.parentElement.querySelector(
".movie-list-item-title"
).innerText;

const desc =
this.parentElement.querySelector(
".movie-list-item-desc"
).innerText;

modalTitle.innerText = movie;
modalDesc.innerText = desc;

modal.style.display="block";

});

});

closeModal.onclick = function(){
modal.style.display="none";
};