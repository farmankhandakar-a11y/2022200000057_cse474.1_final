const container = document.getElementById("todo-container");

fetch("https://jsonplaceholder.typicode.com/todos?_limit=10")
  .then((res) => res.json())
  .then((todos) => {
    todos.forEach((todo) => {
      createCard(todo);
    });
  });

function createCard(todo) {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
        <h3>${todo.title}</h3>
        <p class="status">
            Status: ${todo.completed ? "Completed" : "Pending"}
        </p>

        <button class="delete-btn">
            Delete
        </button>
    `;

  const deleteBtn = card.querySelector(".delete-btn");

  deleteBtn.addEventListener("click", () => {
    fetch(
      `https://jsonplaceholder.typicode.com/todos/${todo.id}`,
      {
        method: "DELETE",
      }
    ).then((response) => {
      if (response.ok) {
        card.remove();
      }
    });
  });

  container.appendChild(card);
}
