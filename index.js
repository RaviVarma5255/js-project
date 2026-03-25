function openSearch(event) {
    event.stopPropagation();

    document.getElementById("trending").style.display = "block";
    document.querySelector(".below-content").style.display = "none";
}

function closeSearch() {
    document.getElementById("trending").style.display = "none";
    document.querySelector(".below-content").style.display = "block";
    document.getElementById("searchInput").value = "";
}

document.addEventListener("click", () => {
    closeSearch();
});



const resaleBtns = document.getElementsByClassName("resaleBtn");
const modal = document.getElementById("modal");
const overlay = document.getElementById("overlay");
const closeModal = document.getElementById("closeModal");

for (let btn of resaleBtns) {
  btn.addEventListener("click", () => {
    modal.style.display = "block";
    overlay.style.display = "block";
  });
}

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
  overlay.style.display = "none";
});

overlay.addEventListener("click", () => {
  modal.style.display = "none";
  overlay.style.display = "none";
});






