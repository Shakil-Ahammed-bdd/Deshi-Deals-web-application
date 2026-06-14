console.log(document);

function getElement(id) {
  const element = document.getElementById(id);
  return element;
}


getElement("product-box").addEventListener("click", function (e) {
  if (e.target.className.includes("cart-btn")) {
    // alert("card clicked");
    const cartButton = e.target;
    const productImg =
      cartButton.parentNode.parentNode.parentNode.children[0].children[0].src;
    //   console.log(productImg)

    const productTitle =
      cartButton.parentNode.parentNode.children[0].innerText;
    //   console.log(productTitle)

    const productPrice =
      cartButton.parentNode.parentNode.children[2].children[0].innerText;
        // console.log(productPrice)

    const totalPrice = getElement('total-price').innerText;
    // console.log(totalPrice)

    const currentTotal = Number(productPrice) + Number(totalPrice);
    getElement("total-price").innerText = currentTotal;

    const cartContainer = getElement("cart-container");

    const newCart = document.createElement("div");
    newCart.innerHTML = `
    <div class="bg-gray-200 rounded-xl flex justify-between p-4">
                  <img src="${productImg}" alt="" class="w-10" />
                  <div class="">
                    <h2 class="font-bold">${productTitle}</h2>
                    <h2 class="">${productPrice} Tk</h2>
                  </div>
            </div>
    `;

    cartContainer.append(newCart);

    const quantity = getElement("total-quantity").innerText;
    console.log(quantity);

    const currentQuantity = Number(quantity) + 1;
    getElement("total-quantity").innerText = currentQuantity;
  }
});


document.getElementById("btn-clear").addEventListener("click", function () {
  const cartContainer = getElement("cart-container");
  cartContainer.innerHTML = "";
  getElement("total-quantity").innerText = 0;
  getElement("total-price").innerText = 0;
});



// traditional way
// document.getElementById("cart-btn-1").addEventListener("click", function () {
//     const title = getElement('card-title-1').innerText
//     const price = getElement('card-price-1').innerText
//     // console.log(title,price)

//     const totalPrice = getElement('total-price').innerText
//     // console.log(totalPrice)

//     let currentTotal = Number(price) + Number(totalPrice)
//     getElement('total-price').innerText = currentTotal.toFixed(2);
//     // console.log(currentTotal)

//     const cartContainer = getElement('cart-container');

//     const newCart = document.createElement('div');
//     newCart.innerHTML = `
//         <div class="bg-gray-200 rounded-xl flex justify-between p-4">
//                   <img src="./assets/kitchen-1.png" class="w-10" alt="">
//                   <div class="">
//                     <h2 class="font-bold">Title</h2>
//                     <h2 class="font-semibold">Price</h2>
//                   </div>
//                 </div>
//     `
//     cartContainer.append(newCart);
// });