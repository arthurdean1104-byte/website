

// PRODUCT DATA
const products = [
    {
        name: "Air Jordan 4 Retro",
        price: 249.99,
        img: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3"
    },
    {
        name: "Nike Air Max 1",
        price: 219.99,
        img: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9b2"
    },
    {
        name: "Jordan 1 Low OG",
        price: 299.99,
        img: "https://images.unsplash.com/photo-1613011639886-8e0b3f3bc6c3"
    },
    {
        name: "Reebok Classic Leather",
        price: 209.99,
        img: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28"
    }
];

// RENDER PRODUCTS
const grid = document.getElementById("product-grid");

products.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <img src="${product.img}" alt="${product.name}">
        <div class="card-content">
            <h3>${product.name}</h3>
            <p class="price">$${product.price}</p>
            <a href="#" class="btn">Add to Cart</a>
        </div>
    `;

    grid.appendChild(card);
});

// CONTACT FORM
document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Thanks for reaching out! We'll respond soon.");
    this.reset();
});

// SMOOTH PARALLAX EFFECT
window.addEventListener("scroll", function(){
    const scrollY = window.scrollY;
    document.querySelectorAll(".parallax-bg").forEach(bg => {
        bg.style.transform = `translateY(${scrollY * 0.4}px)`;
    });
});

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e){
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({behavior:"smooth"});
    });
});