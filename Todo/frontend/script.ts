// Select DOM Elements
const form_modale_container = document.querySelector(".form-container") as HTMLElement;
const open_modale_btn = document.querySelector(".open") as HTMLButtonElement;
const close_modale_btn = document.querySelector(".close") as HTMLButtonElement;
const user_name_form = document.querySelector(".user_name_form") as HTMLFormElement;
const user_name_container = document.querySelector(".user_name_container") as HTMLElement;
const completed_todo_container = document.querySelector(".completed_todos") as HTMLElement;
const pending_todo_container = document.querySelector(".pending_todos") as HTMLElement;
const submit_todo = document.querySelector(".submit_todo") as HTMLButtonElement;
const todo_field = document.querySelector("#todo") as HTMLTextAreaElement;

// State
let all_todos: Todo[] = [];
let user_name = localStorage.getItem("user_name") || "";

// Prompt for username if not already set
if (!user_name) {
    user_name_container.style.display = "flex";
} else {
    user_name_container.style.display = "none";
    fetchTodos();
}

// Handle username submission
user_name_form.addEventListener("submit", (event: Event): void => {
    event.preventDefault();
    const userInput = user_name_form.querySelector("input") as HTMLInputElement;
    user_name = userInput.value.trim();

    if (user_name) {
        localStorage.setItem("user_name", user_name);
        user_name_container.style.display = "none";
        fetchTodos();
    }
});

// Open/Close Modal
open_modale_btn.addEventListener("click", () => form_modale_container.style.display = "flex");
close_modale_btn.addEventListener("click", () => form_modale_container.style.display = "none");

// Add Todo
submit_todo.addEventListener("click", async () => {
    const todo = todo_field.value.trim();

    if (!todo) {
        alert("Please enter a todo.");
        return;
    }

    try {
        await addTodo(todo);
        todo_field.value = "";
        form_modale_container.style.display = "none";
    } catch (error) {
        console.error("Error adding todo:", error);
    }
});

// Types
interface Todo {
    todo: string;
    status: Status;
    _id: string;
}

enum Status {
    Pending = "pending",
    Complete = "complete",
}

// API Functions
async function fetchTodos(): Promise<void> {
    try {
        const response = await fetch(`http://localhost:5555/get_todos/${user_name}`);
        const result = await response.json();
        all_todos = result.data || [];
        renderTodos();
    } catch (error) {
        console.error("Error fetching todos:", error);
    }
}

async function addTodo(todo: string): Promise<void> {
    try {
        const response = await fetch(`http://localhost:5555/create_todo/${user_name}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ todo, status: Status.Pending }),
        });
        const result = await response.json();
        console.log(result.data);
        all_todos.unshift(result.data);
        renderTodos();
    } catch (error) {
        console.error("Error adding todo:", error);
    }
}

async function toggleComplete(id: string): Promise<void> {
    try {
        const todo = all_todos.find((t) => t._id === id);
        if (!todo) return;

        const response = await fetch(`http://localhost:5555/update_todo/${user_name}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id, status: todo.status === Status.Pending ? Status.Complete : Status.Pending }),
        });
        if (!response.ok) {
            alert("cant toggled Complete")
            return
        }
        todo.status = todo.status === Status.Pending ? Status.Complete : Status.Pending;
        renderTodos();
    } catch (error) {
        console.error("Error toggling todo status:", error);
    }
}

async function deleteTodo(id: string): Promise<void> {
    try {
        await fetch(`http://localhost:5555/delete_todo/${user_name}`, {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id }),
        });
        all_todos = all_todos.filter((t) => t._id !== id);
        renderTodos();
    } catch (error) {
        console.error("Error deleting todo:", error);
    }
}

// Render Todos
function renderTodos(): void {
    pending_todo_container.innerHTML = "";
    completed_todo_container.innerHTML = "";
    const pending: string = `<h1>Pending Todo</h1>`
    const complete: string = `<h1>Complete Todo</h1>`
    pending_todo_container.innerHTML = pending
    completed_todo_container.innerHTML = complete

    all_todos.forEach((todo) => {
        const todoDiv = document.createElement("div");
        todoDiv.className = "todo_container";
        todoDiv.style.backgroundColor = todo.status === Status.Pending ? generateDarkColors() : generateLightColors();

        const todoName = document.createElement("div");
        todoName.className = "todo_name";
        todoName.textContent = todo.todo;
        todoName.style.color = todo.status === Status.Pending ? generateLightColors() : generateDarkColors();

        const toggle_button = document.createElement("button");
        toggle_button.textContent = todo.status === Status.Pending ? "Done" : "Reopen";
        toggle_button.className = "toggle_button"
        toggle_button.style.backgroundColor = generateLightColors();
        toggle_button.style.color = generateDarkColors();
        toggle_button.onclick = () => toggleComplete(todo._id);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete_button"
        deleteBtn.style.color = generateLightColors();
        deleteBtn.style.backgroundColor = generateDarkColors();

        deleteBtn.onclick = () => deleteTodo(todo._id);

        if (todo.status === Status.Pending) {
            todoDiv.append(todoName, toggle_button);
            pending_todo_container.append(todoDiv);
        } else {
            todoDiv.append(todoName, deleteBtn);
            completed_todo_container.append(todoDiv);
        }
    });
}

// Helper Functions
function generateDarkColors(): string {
    return `rgb(${Math.random() * 100}, ${Math.random() * 100}, ${Math.random() * 100})`;
}

function generateLightColors(): string {
    return `rgb(${Math.random() * 155 + 100}, ${Math.random() * 155 + 100}, ${Math.random() * 155 + 100})`;
}
