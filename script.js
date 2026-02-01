const thumbs = document.querySelectorAll(".thumb");
const lightbox = document.getElementById("lightbox");
const preview = document.getElementById("preview");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const closeBtn = document.getElementById("close");

let currentIndex = 0;

thumbs.forEach((img, index) => {
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    preview.src = img.src;
    currentIndex = index;
  });
});

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex >= thumbs.length) currentIndex = 0;
  preview.src = thumbs[currentIndex].src;
});

prevBtn.addEventListener("click", () => {
  currentIndex--;
  if (currentIndex < 0) currentIndex = thumbs.length - 1;
  preview.src = thumbs[currentIndex].src;
});

closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});