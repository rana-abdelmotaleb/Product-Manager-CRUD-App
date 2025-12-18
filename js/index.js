var productName = document.getElementById("productNameInput");
var productPrice = document.getElementById("productPriceInput");
var productCategory = document.getElementById("productCategoryInput");
var productDesc = document.getElementById("productDescInput");
var productImage = document.getElementById("productImageInput");
var productSearch = document.getElementById("productSearchInput");

var addBtn = document.getElementById("addBtnInput");
var updateBtn = document.getElementById("updateBtnInput");

var productList = [];
var currentIndex;
if (localStorage.getItem("products")) {
  productList = JSON.parse(localStorage.getItem("products"));
}
  displayProduct();


function validationName() { validate(productName, /^[a-zA-Z]{2,15}$/); }
function validationPrice() { validate(productPrice, /^[0-9]{2,15}$/); }
function validationCategory() { validate(productCategory, /^[a-zA-Z]{2,20}$/); }
function validationDescription() { validate(productDesc, /^[a-zA-Z0-9 ]{2,200}$/); }

function validate(input, regex) {
  if (regex.test(input.value)) {
    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
  } else {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
  }
}

function isFormValid() {
  return (
    productName.classList.contains("is-valid") &&
    productPrice.classList.contains("is-valid") &&
    productCategory.classList.contains("is-valid") &&
    productDesc.classList.contains("is-valid") &&
    productImage.files.length > 0
  );
}

/* ===== ADD PRODUCT ===== */
function addProduct() {
  if (!isFormValid()) {
    showToast("Please fill all fields ❌");
    return;
  }

  addBtn.classList.add("btn-loading");
  addBtn.innerHTML = `<i class="fa fa-spinner fa-spin"></i> Adding...`;

  setTimeout(() => {

    var reader = new FileReader();
    reader.onload = function (e) {

      var product = {
        code: productName.value,
        price: productPrice.value,
        category: productCategory.value,
        desc: productDesc.value,
        image: e.target.result
      };

      productList.push(product);
      localStorage.setItem("products", JSON.stringify(productList));
      displayProduct();
      clearData();
      showToast("Product Added ✅");

      addBtn.classList.remove("btn-loading");
      addBtn.innerHTML = `<i class="fa fa-plus"></i> Add`;
    };

    reader.readAsDataURL(productImage.files[0]);

  }, 1000);
}


/* ===== DISPLAY PRODUCTS ===== */
function displayProduct() {
  if (productList.length === 0) {
    document.getElementById("inner").innerHTML = `
      <div class="col-12 text-center py-5">
        <i class="fa fa-box-open fa-3x mb-3"></i>
        <h5>No products yet</h5>
        <p class="text-muted empty-text">Start by adding a new product</p>
      </div>
    `;
    return;
  }

  var cartona = "";
 for (var i = 0; i < productList.length; i++) {
  cartona += `
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100 p-3 shadow-lg">
        <img src="${productList[i].image}" class="img-fluid mb-2" style="height:140px; width:auto; object-fit:cover;">
        <div class="card-body text-center">
          <h5 class="card-title mb-2">${productList[i].code}</h5>

          <p class="card-category mb-1 text-muted">Category: ${productList[i].category}</p>
          <p class="card-text mb-1">Description: ${productList[i].desc}</p>
          <p class="card-price mb-0">Price: $${productList[i].price}</p>
        </div>

        <div class="card-footer bg-transparent border-0 d-flex justify-content-center gap-2">
          <button onclick="deleteProduct(${i})" class="btn btn-outline-danger btn-sm">
            <i class="fa fa-trash"></i> Delete
          </button>
          <button onclick="setFormUpdate(${i})" class="btn btn-outline-warning btn-sm">
            <i class="fa fa-pen"></i> Update
          </button>
        </div>
      </div>
    </div>`;
}

  document.getElementById("inner").innerHTML = cartona;
}

/* ===== DELETE ===== */
function deleteProduct(index) {
  productList.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(productList));
  displayProduct();
  showToast("Product Deleted ❌");
}

/* ===== UPDATE ===== */
function setFormUpdate(index) {
  currentIndex = index;
  addBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");

  productName.value = productList[index].code;
  productPrice.value = productList[index].price;
  productCategory.value = productList[index].category;
  productDesc.value = productList[index].desc;
}

function updateProduct() {
  if (productImage.files.length > 0) {
    var reader = new FileReader();
    reader.onload = function(e) {
      productList[currentIndex].image = e.target.result;
      finalizeUpdate();
    };
    reader.readAsDataURL(productImage.files[0]);
  } else {
    finalizeUpdate();
  }
}

function finalizeUpdate() {
  productList[currentIndex].code = productName.value;
  productList[currentIndex].price = productPrice.value;
  productList[currentIndex].category = productCategory.value;
  productList[currentIndex].desc = productDesc.value;

  localStorage.setItem("products", JSON.stringify(productList));
  displayProduct();
  clearData();
  addBtn.classList.remove("d-none");
  updateBtn.classList.add("d-none");
  showToast("Product Updated ✨");
}

/* ===== SEARCH ===== */
function searchProduct() {
  var term = productSearch.value.toLowerCase();
  var cartona = "";
    var found = false;

  for (var i = 0; i < productList.length; i++) {
    if (productList[i].code.toLowerCase().includes(term)) {
      found = true;
     cartona += `
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100 p-3 shadow-lg">
        <img src="${productList[i].image}" class="img-fluid mb-2" style="height:140px; width:auto; object-fit:cover;">
        <div class="card-body text-center">
          <h5 class="card-title mb-2">${productList[i].code}</h5>

          <p class="card-category mb-1 text-muted">Category: ${productList[i].category}</p>
          <p class="card-text mb-1">Description: ${productList[i].desc}</p>
          <p class="card-price mb-0">Price: $${productList[i].price}</p>
        </div>

        <div class="card-footer bg-transparent border-0 d-flex justify-content-center gap-2">
          <button onclick="deleteProduct(${i})" class="btn btn-outline-danger btn-sm">
            <i class="fa fa-trash"></i> Delete
          </button>
          <button onclick="setFormUpdate(${i})" class="btn btn-outline-warning btn-sm">
            <i class="fa fa-pen"></i> Update
          </button>
        </div>
      </div>
    </div>`;
    }
  }
  if (!found) {
  cartona = `
    <div class="col-12 text-center py-5">
      <i class="fa fa-search fa-3x mb-3 "></i>
      <h5>No products found</h5>
      <p class="text-muted empty-text">Try a different search term</p>
    </div>`;
}

  document.getElementById("inner").innerHTML = cartona;
}

/* ===== UTILITIES ===== */
function clearData() {
  productName.value = "";
  productPrice.value = "";
  productCategory.value = "";
  productDesc.value = "";
  productImage.value = "";
  document.querySelectorAll(".is-valid").forEach(el => el.classList.remove("is-valid"));
}

function showToast(msg) {
  var toast = document.getElementById("toast");
  toast.innerText = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

/* ===== DARK MODE ===== */
function toggleDark() {
  document.body.classList.toggle("dark");
  var icon = document.getElementById("themeIcon");
  if (document.body.classList.contains("dark")) {
    icon.classList.replace("fa-moon", "fa-sun");
    localStorage.setItem("darkMode", "true");
  } else {
    icon.classList.replace("fa-sun", "fa-moon");
    localStorage.setItem("darkMode", "false");
  }
}

if (localStorage.getItem("darkMode") === "true") {
  document.body.classList.add("dark");
  document.getElementById("themeIcon").classList.replace("fa-moon", "fa-sun");
}
