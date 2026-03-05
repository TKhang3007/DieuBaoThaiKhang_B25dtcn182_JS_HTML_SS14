// DOM

// Element
// Atr
// Text


console.log({ document });


// Element: các thẻ

// Cách truy xuất
// -Cách lấy các thẻ trong html
let itemElement = document.getElementById("item_1");
console.log(itemElement);

let ulElement = document.getElementById("list");
console.log(ulElement);

let listItemElement = document.getElementsByClassName("item");
console.log(listItemElement);

console.log(listItemElement.length);
console.log(Array.from(listItemElement));

Array.from(listItemElement).forEach((element) => {
    console.log(element.innerText);
});

let firstElement = document.querySelector("#item_01");
console.log(firstElement);

let listItemElementQuery = document.querySelectorAll(".item");
console.log(listItemElementQuery);

// innerText

let listElement = document.getElementById("list");
console.log(listElement.innerText);
console.log(listElement.innerHTML);
console.log(listElement.textContent);

