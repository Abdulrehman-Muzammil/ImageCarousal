


const right = document.getElementById('right');
const left = document.getElementById('left');
const Slider = document.getElementById('Slider');
const products = document.querySelectorAll('.product');

right.addEventListener('click', () => {
    console.log("click right");
    Slider.scrollLeft += 120;
});

left.addEventListener('click', () => {
    console.log("click left"); // Corrected log message
    Slider.scrollLeft -= 120;
});

const maxScroll = Slider.scrollWidth - Slider.clientWidth;

function autoplay() {
    if (Slider.scrollLeft >= maxScroll) {
        Slider.scrollLeft = 0; // Reset to start
    } else {
        Slider.scrollLeft += 1; // Smooth scroll
    }
}

// Start autoplay
let play = setInterval(autoplay, 50);

for(let i=0;i<products.length ;i++)
{
    products[i].addEventListener("mouseover",()=>
    {
clearInterval(play);
    });
    products[i].addEventListener("mouseleave",()=>
    {
 return play=setInterval(autoplay,50);
    })
}


