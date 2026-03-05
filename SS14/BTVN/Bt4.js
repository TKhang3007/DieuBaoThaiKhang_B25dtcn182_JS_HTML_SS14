const products = [
{ id: 1, name: "Bánh Chưng", price: 150000 },
{ id: 2, name: "Giò Lua", price: 180000 },
{ id: 3, name: "Canh Đào", price: 500000 },
{ id: 4, name: "Mứt Tết", price: 120000 },
{ id: 5, name: "Bao Li Xi", price: 25000 },
{ id: 6, name: "Dưa Hấu Tết", price: 80000 }
]

const productsList = () => {
    let productList = document.getElementById("product-list");

    productList.innerHTML= ``;
    products.forEach((product) => {
        let itemElement = document.createElement("div");

        itemElement.innerHTML = `<div>
        Món: ${product.name} - Giá:${product.price}
        <button onclick="deleteElement(${product.id})">delete</button>
        </div>
        `

        productList.appendChild(itemElement);
    });
};

productsList();

const productForm = (e) => {
    e.preventDefault();

    let inputElement = document.getElementById("product-name");
    let inputElements = document.getElementById("product-price");
    let newName = inputElement.value;
    let newPrice = inputElements.value;

    let newProduct = {
        id: Date.now(),
        name: newName,
        price: newPrice
    }

    products.push(newProduct);
    productsList();
    inputElement.value = ``;
    inputElements.value = ``;
}

let buttonAddElement = document.getElementById("submit");
buttonAddElement.addEventListener("click", productForm);

const deleteElement = (idProduct) => {
    let indexProduct = products.findIndex((product) => {
        return product.id === idProduct;
    });

    products.splice(indexProduct, 1);
    productsList();
}

