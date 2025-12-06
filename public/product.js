

function changeQuantity(change) {
    const qtyInput = document.getElementById('quantity');
    let currentQty = parseInt(qtyInput.value);
    currentQty += change;
  
    if (currentQty < 1) currentQty = 1;
    qtyInput.value = currentQty;
  }
  
  function changeQuantity(change) {
    const qtyInput = document.getElementById('quantity');
    let currentQty = parseInt(qtyInput.value);
    currentQty += change;
  
    if (currentQty < 1) currentQty = 1;
    qtyInput.value = currentQty;
  }
  
  // Toggle favorite heart
  document.getElementById('favoriteBtn').addEventListener('click', function () {
    const icon = this.querySelector('i');
    icon.classList.toggle('far'); // outline heart
    icon.classList.toggle('fas'); // solid heart
  });
  
  const sizeDropdown = document.getElementById("size");
  const colorDropdown = document.getElementById("color");
  const quantityInput = document.getElementById("quantity");
  const sizeInput = document.getElementById("selectedSize");
  const colorInput = document.getElementById("selectedColor");
  const quantityHiddenInput = document.getElementById("selectedQuantity");

  sizeDropdown.addEventListener("change", () => {
    sizeInput.value = sizeDropdown.value;
  });
  colorDropdown.addEventListener("change", () => {
    colorInput.value = colorDropdown.value;
  });
  quantityInput.addEventListener("input", () => {
    quantityHiddenInput.value = quantityInput.value;
  });

  // initialize
  sizeInput.value = sizeDropdown.value;
  colorInput.value = colorDropdown.value;
  quantityHiddenInput.value = quantityInput.value;

  function changeQuantity(change) {
    let qtyInput = document.getElementById("quantity");
    let current = parseInt(qtyInput.value);
    let newQty = Math.max(1, current + change);
    qtyInput.value = newQty;
    document.getElementById("selectedQuantity").value = newQty;
  }

 
  