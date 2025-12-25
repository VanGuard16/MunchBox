
// const sidebar = document.querySelector(".sidebar")
// const body = document.querySelector('body');
// function showSidebar(){
//     body.classList.add("active");
// }
// function hideSidebar(){
//     body.classList.remove("active");
// }
// reveal elements on scroll
document.addEventListener("DOMContentLoaded", function () {
    const elements = document.querySelectorAll(".reveal");
    const  rightToLeftElements = document.querySelectorAll(".right-to-left");
    const  leftToRightElements = document.querySelectorAll(".left-to-right");
    function revealOnScroll() {
        elements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight - 50) {
          element.classList.add("visible");
        }
        });
    }
    function rightToLeft() {
        rightToLeftElements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight - 150) {
          element.classList.add("visible");
        }
        });
    }
    function leftToRight() {
        leftToRightElements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight - 150) {
          element.classList.add("visible");
        }
        });
    }
    window.addEventListener("scroll", revealOnScroll);
    window.addEventListener("scroll", rightToLeft);
    window.addEventListener("scroll", leftToRight);
    revealOnScroll();
    rightToLeft() // Run on page load in case elements are already in view
});
function addAlertToButtons(){
    const buttons = document.querySelectorAll(".order");
    buttons.forEach((button) => {
        button.addEventListener("click", () => {
        const foodName = button.getAttribute("data-name");
        //     alert(`${foodName} order Placed Successfully`)
        showAlert(foodName)
        cart()
        })
    })
}
addAlertToButtons()
function showAlert(foodName) {
    let alertBox = document.getElementById("customAlert");
    alertBox.innerHTML = `
    <div class="alert alert-success alert-dismissible fade show" role="alert">
        <strong>Success!</strong> ${foodName} Order Placed Successfully.
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>    
    </div>`;
    alertBox.style.display = "block";
    // Hide alert after 5 seconds
    setTimeout(() => {
        alertBox.style.display = "none";
    }, 3000);
}

// Slider js
document.addEventListener("DOMContentLoaded", function () {
    const swiper = new Swiper('.swiper', { // Target `.swiper`, not `.slider-wrapper`
        loop: true, 
        grapCursor: true,
        spaceBetween: 30,


        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            dynamicBullets: true,
           
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            0: {
                slidesPerView: 1,
            },
            620: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            }
        }
    });
});

// Cart Increment 
function cart() {
    const cart = document.querySelector('.cart');
    const cartCount = document.querySelector('.cart-count');
    let count = 0;
    count += 1;
    cartCount.textContent = count;
}