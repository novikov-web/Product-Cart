import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import {
  getDatabase,
  ref,
  push,
  onValue,
  remove,
} from "https://www.gstatic.com/firebasejs/12.10.0/firebase-database.js";

const firebaseConfig = {
  databaseURL:
    "https://product-cart-4e3a1-default-rtdb.europe-west1.firebasedatabase.app",
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const productsInDB = ref(database, "productList");

const inputFieldElement = document.getElementById("input-field");
const addButtonElement = document.getElementById("add-product-button");
const shoppingListElement = document.getElementById("shopping-list");

addButtonElement.addEventListener("click", function () {
  let inputValue = inputFieldElement.value;
  if (inputValue == "") {
    return;
  }
  push(productsInDB, inputValue);

  clearInputFieldElement();
});

onValue(productsInDB, function (snapshot) {
  if (snapshot.exists()) {
    let productsArray = Object.entries(snapshot.val());

    clearShoppingListElement();

    for (let i = 0; i < productsArray.length; i++) {
      let currentProduct = productsArray[i];

      appendItemToShoppingListElement(currentProduct);
    }
  } else {
    shoppingListElement.innerHTML = "";
  }
});

function clearInputFieldElement() {
  inputFieldElement.value = "";
}

function clearShoppingListElement() {
  shoppingListElement.innerHTML = "";
}

function appendItemToShoppingListElement(item) {
  let itemID = item[0];
  let itemValue = item[1];

  let newElement = document.createElement("li");

  newElement.id = itemID;
  newElement.textContent = itemValue;

  newElement.addEventListener("click", function () {
    let exactProductInDB = ref(database, `productList/${itemID}`);

    remove(exactProductInDB);
  });

  shoppingListElement.append(newElement);
}
