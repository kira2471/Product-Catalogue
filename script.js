let card = document.querySelector(".card");
let priceFilter = document.getElementById("price");

let category = document.getElementById("category");
let inputValue = document.getElementById("input-value");
card.classList.add("card");

// unOptimze code

// Showing all the product to the screen

// fetch("products.json")
//   .then((response) => response.json())
//   .then((data) => {
//     data.forEach((product) => {
//       let productCard = document.createElement("div");
      // productCard.innerHTML = `
      //       <img src="${product.image}" width="200">
      //       <h3>${product.name}</h3>
      //       <p>₹${product.price}</p>
      //       <p>Category:${product.category}</p>
      //       <p>Brand:${product.brand}</p>
      //       <p>rating:${product.rating}</p>
      //       <p>Stock:</p> ${product.stock}</p>

      //     `;
//       card.appendChild(productCard);
//     });
//   });

// filtering price

// priceFilter.addEventListener("change", () => {
//   let value = priceFilter.value;

//   //   console.log(value);
//   fetch("products.json")
//     .then((response) => response.json())
//     .then((data) => {
//       let filteredzProducts = data.filter((product) => {
//         if (value === "all") {
//           return true;
//         }
//         if (value === "0-500") {
//           return product.price <= 500;
//         }
//         if (value === "501-1000") {
//           return product.price >= 501 && product.price <= 1000;
//         }
//         if (value === "1001-5000") {
//           return product.price >= 1001 && product.price <= 5000;
//         }
//         if (value === "5000+") {
//           return product.price >= 5000;
//         }
//       });
//        if ( filteredzProducts.length === 0) {
//         card.innerHTML = `
//        <div class="not-found">
//        <h2>Product Not Found</h2>
//        <p>Try another search.</p>
//        </div>
//   `;
//       }
//       else{

//         card.innerHTML = "";

//         filteredzProducts.forEach((product) => {
//           let productCard = document.createElement("div");

//           productCard.innerHTML = `
//         <img src="${product.image}" width="200">
//         <h3>${product.name}</h3>
//         <p>₹${product.price}</p>
//         <p>Category: ${product.category}</p>
//         <p>Brand: ${product.brand}</p>
//         <p>Rating: ${product.rating}</p>
//         <p>Stock: ${product.stock}</p>
//       `;

//           card.appendChild(productCard);
//         });
//       }
//     });
// });

// filtering category

// category.addEventListener("change", () => {
//   let value = category.value;

// console.log(value)

//   fetch("products.json")
//     .then((resposne) => resposne.json())
//     .then((data) => {
//       // console.log(data)
//       let filteredCategory = data.filter((product) => {
//         if (value === "all") {
//           return true;
//         }
//   if (value === "electronics") {
//     return product.category === "Electronics";
//   }
//   if (value === "fashion") {
//     return product.category === "Fashion";
//   }
//   if (value === "home") {
//     return product.category === "Home";
//   }
//   if (value === "sports") {
//     return product.category === "Sports";
//   }
//   if (value === "books") {
//     return product.category === "Books";
//   }
// });
//       // console.log(filteredCategory)

//         card.innerHTML = "";
//         filteredCategory.forEach((product) => {
//           let productCard = document.createElement("div");

//           productCard.innerHTML = `
//         <img src="${product.image}" width="200">
//         <h3>${product.name}</h3>
//         <p>₹${product.price}</p>
//         <p>Category: ${product.category}</p>
//         <p>Brand: ${product.brand}</p>
//         <p>Rating: ${product.rating}</p>
//         <p>Stock: ${product.stock}</p>
//       `;

//           card.appendChild(productCard);
//           // card.appendChild(productCard);
//         });

//     });
// });

// Searching filter

// inputValue.addEventListener("input", () => {
//   Promise.
//   fetch("products.json")
//     .then((response) => response.json())
//     .then((data) => {
//       // console.log(value)
//       let value = inputValue.value.toLowerCase();
//       let filterProducts = data.filter((product) => {
//         return product.name.toLowerCase().includes(value);
//       });

//       card.innerHTML = "";
//       if (filterProducts.length === 0) {
//         card.innerHTML = `
//     <div class="not-found">
//       <h2>Product Not Found</h2>
//       <p>Try another search.</p>
//     </div>
//   `;
//       } else {
//         filterProducts.forEach((product) => {
//           let productCard = document.createElement("div");

//           productCard.innerHTML = `
//           <img src="${product.image}" width="200">
//         <h3>${product.name}</h3>
//         <p>₹${product.price}</p>
//         <p>Category: ${product.category}</p>
//         <p>Brand: ${product.brand}</p>
//         <p>Rating: ${product.rating}</p>
//         <p>Stock: ${product.stock}</p>
//       `;

//           card.appendChild(productCard);
//         });
//       }
//     });
// });

// Optimize  code 

function filterProducts() {
  fetch("products.json")
    .then((response) => response.json())
    .then((data) => {
      let searchValue = inputValue.value.toLowerCase();
      let categoryValue = category.value;
      let priceValue = priceFilter.value;
      const filterProducts = data.filter((product) => {
        // console.log(product)

        // Search Filter
        let searchMatch = product.name.toLowerCase().includes(searchValue);
        // console.log(searchMatch)

        // category filter

        let categoryMatch;

        if (categoryValue === "all") {
          categoryMatch = true;
        }
        if (categoryValue === "electronics") {
          categoryMatch = product.category === "Electronics";
        }
        if (categoryValue === "fashion") {
          categoryMatch = product.category === "Fashion";
        }
        if (categoryValue === "home") {
          categoryMatch = product.category === "Home";
        }
        if (categoryValue === "sports") {
          categoryMatch = product.category === "Sports";
        }
        if (categoryValue === "books") {
          categoryMatch = product.category === "Books";
        }
        // console.log(categoryMatch)
  
        // price filter

        let priceMatch;
        if ( priceValue === "all") {
          priceMatch= true;
        }
        if ( priceValue === "0-500") {
          priceMatch=product.price <= 500;
        }
        if ( priceValue === "501-1000") {
          priceMatch =product.price >= 501 && product.price <= 1000;
        }
        if ( priceValue === "1001-5000") {
          priceMatch = product.price >= 1001 && product.price <= 5000;
        }
        if ( priceValue === "5000+") {
          priceMatch= product.price >= 5000;
        }
        return searchMatch && priceMatch && categoryMatch
      });

      // product showing in the UI and no product found page

      if(filterProducts.length === 0){
          card.innerHTML = `
          <div class="not-found">
            <h2>Product Not Found</h2>
            <p>Try another search.</p>
          </div>
        `;
        return;
      }
          card.innerHTML = ""
          filterProducts.forEach((product) =>{
            let productCard = document.createElement("div")
            productCard.innerHTML = `
            <img src="${product.image}" width="200">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <p>Category:${product.category}</p>
            <p>Brand:${product.brand}</p>
            <p>rating:${product.rating}</p>
            <p>Stock:</p> ${product.stock}</p>

          `;
          card.appendChild(productCard)
          // console.log(card)
          // console.log(productCard)
        })
    });
}
filterProducts();

priceFilter.addEventListener("change",filterProducts)
category.addEventListener("change",filterProducts)
inputValue.addEventListener("input",filterProducts)
