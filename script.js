let input = document.querySelector("input");
let addBtn = document.querySelector(".add");
let list = document.querySelector(".list");
let arr = JSON.parse(localStorage.getItem("list")) || [];

function save() {
    localStorage.setItem("list", JSON.stringify(arr));
}

function display() {
    list.innerHTML = "";
    arr.forEach((e) => {
        let li = document.createElement("li");
        li.innerHTML = `
      <p>${e.value}</p>
      <div>
        <span><i class="fa-solid fa-check"></i></span>
        <span><i class="fa-solid fa-pen-to-square"></i></span>
        <span><i class="fa-solid fa-trash"></i></span>
      </div>
    `;
        list.appendChild(li);
    });
}

addBtn.addEventListener("click", () => {
    let obj = {
        id: arr.length ? arr[arr.length - 1].id + 1 : 1,
        value: input.value,
        todo: false,
    };
    arr.push(obj);
    save();
    display();
    input.value = "";
});

display();
