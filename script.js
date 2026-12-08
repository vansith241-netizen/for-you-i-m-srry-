const question = document.querySelector(".question");
const image = document.querySelector(".gif");
const yesBtn = document.querySelector(".yes-btn");
const noBtn = document.querySelector(".no-btn");

yesBtn.addEventListener("click", () => {
    question.innerHTML = "yeahhh I love you sm kimkim! but i don't know if you love me back :(";
        image.src = "https://imgs.search.brave.com/eoGbmbXDp21th4tapngf2T8N1tiiNJui3JJs3nKhpWk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS50ZW5vci5jb20v/Vk9YclUwQllBeE1B/QUFBai90b24tdG9u/LWZyaWVuZHMtdGhh/bmsteW91LmdpZg.gif";
})

noBtn.addEventListener("mouseover", () => {
    const noBtnRect = noBtn.getBoundingClientRect();
    const maxX = window.innerWidth - noBtnRect.width;
    const maxY = window.innerHeight - noBtnRect.height;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";   
}); 