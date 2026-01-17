const openBtn = document.getElementById("openLetter");
const paper = document.getElementById("paper");
const closeBtn = document.getElementById("closePaper");

openBtn.addEventListener("click", () => {
  paper.classList.add("open");
  openBtn.style.display = "none";
});

closeBtn.addEventListener("click", () => {
  paper.classList.remove("open");
  openBtn.style.display = "inline-block";
});
