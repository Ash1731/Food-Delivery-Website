// Dishes with images
const dishes = [
    { name: "Shahi Paneer", price: 180, category: "Paneer", type: "Veg", rating: 4.5, img: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/08/shahi-paneer-recipe.jpg" },
    { name: "Matar Paneer", price: 160, category: "Paneer", type: "Veg", rating: 4.3, img: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/03/matar-paneer.jpg" },
    { name: "Kadai Paneer", price: 190, category: "Paneer", type: "Veg", rating: 4.4, img: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/04/kadai-paneer-recipe.jpg" },
    { name: "Paneer Butter Masala", price: 200, category: "Paneer", type: "Veg", rating: 4.6, img: "https://www.indianhealthyrecipes.com/wp-content/uploads/2020/12/paneer-butter-masala-500x500.jpg" },
    { name: "Chicken Korma", price: 260, category: "Chicken", type: "Non-Veg", rating: 4.5, img: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/08/chicken-korma.jpg" },
    { name: "Chicken Curry", price: 220, category: "Chicken", type: "Non-Veg", rating: 4.3, img: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/chicken-curry-recipe.jpg" },
    { name: "Butter Chicken", price: 300, category: "Chicken", type: "Non-Veg", rating: 4.7, img: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/07/chicken-butter-masala-recipe.jpg" },
    { name: "Dal Fry", price: 100, category: "Dal", type: "Veg", rating: 4.1, img: "https://www.indianhealthyrecipes.com/wp-content/uploads/2023/10/dal-fry-dal-recipe.webp" },
    { name: "Dal Tadka", price: 120, category: "Dal", type: "Veg", rating: 4.2, img: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/04/dal-tadka.jpg" },
    { name: "Veg Biryani", price: 180, category: "Rice", type: "Veg", rating: 4.3, img: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/09/veg-biryani-vegetable-biryani.jpg" },
    { name: "Chicken Biryani", price: 250, category: "Rice", type: "Non-Veg", rating: 4.6, img: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/12/chicken-biryani.jpg" },
    { name: "Margherita Pizza", price: 200, category: "Pizza", type: "Veg", rating: 4.5, img: "https://static.toiimg.com/thumb/53110049.cms?width=1200&height=900" },
    { name: "Onion Pizza", price: 150, category: "Pizza", type: "Veg", rating: 4.1, img: "https://static.toiimg.com/thumb/59632728.cms?width=1200&height=900" },
    { name: "Tomato Pizza", price: 150, category: "Pizza", type: "Veg", rating: 4.0, img: "https://cdn.uengage.io/uploads/5/image-784528-1715678904.png" },
    { name: "Veg Roll", price: 90, category: "Rolls", type: "Veg", rating: 4.0, img: "https://www.shutterstock.com/image-photo/selective-focus-indian-food-paneer-260nw-2441817529.jpg" },
    { name: "Chicken Roll", price: 150, category: "Rolls", type: "Non-Veg", rating: 4.3, img: "https://lh4.googleusercontent.com/proxy/EG-kWc7b5gqVrXOriIpVK4ao-jNHc5WfpDzv2g0PV_yIhzAl4tAXAy_9q69f00QG-3odYcWYf2jb7keCIUv5DCp2xp16tSMiXnpn" },
    { name: "Veg Momos", price: 100, category: "Momos", type: "Veg", rating: 4.2, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4lF2BEaQlRLls8iujq059r4lUR5-WrWKMNQ&s" },
    { name: "Chicken Momos", price: 140, category: "Momos", type: "Non-Veg", rating: 4.4, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT25qDGRn89fL3uO6cbm3mrEcFfwrcItCfa0g&s" },
    { name: "Veg Thali", price: 100, category: "Thali", type: "Veg", rating: 4.3, img: "https://www.foodiaq.com/wp-content/uploads/2025/06/Veg-Thali.jpg" },
    { name: "Non-Veg Thali", price: 220, category: "Thali", type: "Non-Veg", rating: 4.5, img: "https://thumbs.dreamstime.com/b/indian-non-veg-thali-food-platter-consists-variety-veggies-chicken-meat-lentils-sweet-dish-snacks-etc-selective-focus-225928502.jpg" },
    { name: "Cold Drink", price: 50, category: "Drinks", type: "Veg", rating: 4.0, img: "https://amritfood.com/wp-content/uploads/2021/11/Cold-Coffee.png" },
    { name: "Butter Naan", price: 40, category: "Bread", type: "Veg", rating: 4.1, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTu0yBjOvU4BwUI5r6tJhYU5CQlAYOrqHphIg&s" },
    { name: "Tawa Roti", price: 15, category: "Bread", type: "Veg", rating: 4.1, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWsuN2bga9N_OVWA69dYpdht1J57WnJ8Grww&s" },
    { name: "Tandoori Roti", price: 20, category: "Bread", type: "Veg", rating: 4.1, img: "https://orders.popskitchen.in/storage/2024/09/image-62.png" },
    { name: "Plain Rice", price: 80, category: "Rice", type: "Veg", rating: 4.5, img: "https://media.istockphoto.com/id/491090528/photo/cooked-rice.jpg?s=612x612&w=0&k=20&c=WNeDEUEioyyk6FQZQrVMrtFMDVdtbwtK951eZ8q5FNY=" },
    { name: "Jeera Rice", price: 100, category: "Rice", type: "Veg", rating: 4.4, img: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/12/jeera-rice-recipe.jpg" },
    { name: "Matar Pulao", price: 120, category: "Rice", type: "Veg", rating: 4.1, img: "https://www.whiskaffair.com/wp-content/uploads/2021/03/Peas-Pulao-2-3.jpg" },
    { name: "Egg Rice", price: 130, category: "Rice", type: "Non-Veg", rating: 4.4, img: "https://www.cookwithkushi.com/wp-content/uploads/2024/02/egg_rice_pulao_lunchbox_recipe_ideas-500x375.jpg" },
    { name: "Paneer Rice", price: 150, category: "Rice", type: "Veg", rating: 4.5, img: "https://www.indianveggiedelight.com/wp-content/uploads/2023/09/paneer-fried-rice-featured.jpg" },
    { name: "Chicken Rice", price: 160, category: "Rice", type: "Non-Veg", rating: 4.4, img: "https://www.kannammacooks.com/wp-content/uploads/street-style-chicken-rice-recipe-1-3.jpg" },
    { name: "Special Veg Thali", price: 150, category: "Thali", type: "Veg", rating: 4.1, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8nxDOhDpMwzbdVH_0DYug_eC95lqYlZQ92g&s" },
];

let cart = [];

// Render dishes
function renderDishes(filter = "All", search = "") {
    const list = document.getElementById("dish-list");
    list.innerHTML = "";
    dishes
        .filter(d => (filter === "All" || d.category === filter) && d.name.toLowerCase().includes(search.toLowerCase()))
        .forEach(dish => {
            const div = document.createElement("div");
            div.className = "dish";
            const icon = dish.type === "Veg" ? "🟩 Veg" : "🟥 Non-Veg";
            div.innerHTML = `
        <img src="${dish.img}" alt="${dish.name}">
        <h3>${dish.name}</h3>
        <p class="type">${icon}</p>
        <p class="rating">⭐ ${dish.rating}</p>
        <p><b>₹${dish.price}</b></p>
        <button onclick="addToCart('${dish.name}', ${dish.price})">Add</button>
      `;
            list.appendChild(div);
        });
}
renderDishes();

// Add to cart
function addToCart(name, price) {
    const item = cart.find(c => c.name === name);
    if (item) item.qty++;
    else cart.push({ name, price, qty: 1 });
    updateCart();
}

// Update cart with ❌ button
function updateCart() {
    const cartItems = document.getElementById("cart-items");
    cartItems.innerHTML = "";
    let subtotal = 0;

    cart.forEach((item, index) => {
        subtotal += item.price * item.qty;
        const li = document.createElement("li");
        li.innerHTML = `
      <span>${item.name} x${item.qty}</span>
      <span>₹${item.price * item.qty}</span>
      <button class="remove-btn" onclick="removeFromCart(${index})">❌</button>
    `;
        cartItems.appendChild(li);
    });

    document.getElementById("subtotal").textContent = subtotal;
    document.getElementById("total").textContent = subtotal + (cart.length ? 40 : 0);
    document.getElementById("cart-count").textContent = cart.reduce((a, b) => a + b.qty, 0);
}

// Remove item from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function toggleCart() {
    document.getElementById("cart-drawer").classList.toggle("open");
}

function filterCategory(cat) {
    renderDishes(cat);
}

function searchDish(query) {
    renderDishes("All", query);
}

// ✅ Checkout with Delivery Address Validation
function checkout() {
    const address = document.getElementById("delivery-address")?.value.trim();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    if (!address) {
        alert("🚨 Please enter your delivery address before checkout!");
        return;
    }

    alert("✅ Order placed successfully!\n📍 Delivery to: " + address);
    cart = [];
    updateCart();
    document.getElementById("delivery-address").value = "";
    toggleCart();
}

// Chef's special
const randomDish = dishes[Math.floor(Math.random() * dishes.length)];
document.getElementById("chef-special").textContent =
    randomDish.name + " - ₹" + randomDish.price;

// Hero background mouse rotation
document.addEventListener("mousemove", (e) => {
    const hero = document.querySelector(".hero");
    let x = (e.clientX / window.innerWidth - 0.5) * 15;
    let y = (e.clientY / window.innerHeight - 0.5) * 15;
    hero.style.transform = `rotateY(${x}deg) rotateX(${y}deg) scale(1.02)`;
});
document.addEventListener("mouseleave", () => {
    const hero = document.querySelector(".hero");
    hero.style.transform = `rotateY(0deg) rotateX(0deg) scale(1)`;
});
