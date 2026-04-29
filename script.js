let input = document.getElementById("input-box");
let button = document.getElementById("add-btn");
let list = document.getElementById("list-container");
button.addEventListener("click", (e) => {
  appendTask();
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

  inp.addEventListener("click", () => {
    inp.checked === true
      ? li.classList.add("completed")
      : li.classList.remove("completed");
  });

  btn.addEventListener("click", () => {
    li.remove();
  });
}
