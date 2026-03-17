const slider = document.querySelector(".slider__input")
const image = document.querySelector(".slider__image")

slider.addEventListener("input" , _.debounce((event)=>{
image.style.width = event.target.value+"%"
} , 100))







const boxRef = document.getElementById("box");

window.addEventListener("mousemove", _.debounce((event) => {
    boxRef.style.top = event.clientY + "px";
    boxRef.style.left = event.clientX + "px";
}, 50));