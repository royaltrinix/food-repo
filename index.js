import { menuArray } from "./data.js";

const cartItemArray = []

function renderCart(){
    const cartItems = menuArray.filter((item) => cartItemArray.includes(item.id))
    const cartHtml = document.querySelector('#cart-list') 
    let cartContent = '';
    cartContent += `<h4>Your Order</h4>`;
    
    cartItems.forEach((cartItem) => {
        cartContent += `
        <section class="order-item">
            <div class="item-info">
                <p class="item-name">${cartItem.name}</p>
                <button class="remove-btn">remove</button>
            </div>
            <div class="item-price">
                <p>$${cartItem.price}</p>
            </div>
        </section>
        `
    })
    
    const totalPrice = cartItems.reduce((total, item) => total + item.price, 0);
    cartContent += `
    <section class="order-summary">
        <p class="total-price">
            <span>Total Price:</span>
            <span>$${totalPrice}</span>
        </p>
        <button class="complete-order-btn">Complete Order</button>
    </section> 
    `
    
    cartHtml.innerHTML = cartContent;
}


function getMenuHtml(){
    let menuHtml = ``
    menuArray.forEach(function(item){
        menuHtml += `
    <div class="menu-container">
        <div class="menu-item">
            <p class="menu-emoji">${item.emoji}</p>
            <div class="item-details">
                <h2 class="item-name">${item.name}</h2>
                <h3 class="item-ingredients">${item.ingredients.join(', ')}</h3>
                <p class="item-price">$${item.price}</p>
            </div>
        </div>
        <div>
            <button class="add-btn" data-id="${item.id}">+</button>
        </div>
    </div>
`
    })

    return menuHtml
}


function showThankYouMessage(){
    const cartHtml = document.querySelector('#cart-list');
    cartHtml.innerHTML = `
        <div class="thank-you-message">
            <h2>Thanks, James! Your order is on its way!</h2>
        </div>
    `;
}
function addToCart(id){
    cartItemArray.push(Number(id))
    renderCart();
}

function showModal(){
    const modal = document.querySelector('#order-modal');
    modal.classList.remove('hidden')
}
function hideModal(){
    const modal = document.querySelector('#order-modal');
    modal.classList.add('hidden');
}

function handlePayment(){
    hideModal()
    cartItemArray.length = 0;
    showThankYouMessage();
}
document.addEventListener('click', function(e){
    if(e.target.classList.contains('add-btn')){
        const itemId = e.target.dataset.id;
        addToCart(itemId)
    }

    if(e.target.classList.contains('complete-order-btn')){
        showModal();
    }

    if(e.target.classList.contains('pay-btn')){
        e.preventDefault();
        handlePayment();
    }
})


function render(){
    document.getElementById('menu').innerHTML = getMenuHtml()
}

render();


