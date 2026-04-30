let input = document.getElementById("input-box");
let button = document.getElementById("add-btn");
let list = document.getElementById("list-container");
let clearAllBtn = document.getElementById("clear-btn");
button.addEventListener("click", (e) => {
  appendTask();
});

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") appendTask();
});

clearAllBtn.addEventListener("click", () => {
  list.innerHTML = "";
});

function appendTask() {
  if (input.value === "") {
    alert("Lỗi! Bạn chưa nhập gì");
    return;
  }

  let li = document.createElement("li");
  let inp = document.createElement("input");
  let span = document.createElement("span");
  let btn = document.createElement("button");

  inp.type = "checkbox";
  span.textContent = input.value;
  btn.classList.add("delete-btn");
  btn.textContent = "❌";

  li.append(inp, span, btn);

  list.appendChild(li);

  input.value = "";

  //completed
  inp.addEventListener("click", () => {
    inp.checked === true
      ? li.classList.add("completed")
      : li.classList.remove("completed");
  });

  //deleted
  btn.addEventListener("click", () => {
    li.remove();
  });
}

function filter(mode) {
  let items = list.querySelectorAll("li");
  for (let item of items) {
    let checkbox = item.querySelector("input");
    if (mode === "all") {
      item.style.display = "flex";
    } else if (mode == "active") {
      if (checkbox.checked === true) {
        item.style.display = "none";
      } else {
        item.style.display = "flex";
      }
    } else if (mode === "completed") {
      if (checkbox.checked === true) {
        item.style.display = "flex";
      } else {
        item.style.display = "none";
      }
    }
  }
}

let btnAll = document.querySelectorAll(".filter button");
for (let btn of btnAll) {
  btn.addEventListener("click", () => {
    if (btn.textContent === "all") {
      filter("all");
    } else if (btn.textContent === "active") {
      filter("active");
    } else if (btn.textContent === "completed") {
      filter("completed");
    }
  });
}
