import express from "express";
import { Todo } from "./model.js";
import cors from "cors";

export const app = express();
// Middleware
app.use(express.json());
app.use(cors({ origin: "*", methods: "GET,HEAD,PUT,PATCH,POST,DELETE" }));

// Routes

// Test Route
app.get("/", (req, res) => res.send("Todo API is running!"));

// Create Todo
app.post("/create_todo/:user_name", async (req, res) => {
    try {
        const { user_name } = req.params;
        const { todo, status } = req.body;

        if (!user_name || !todo || !status) {
            return res.status(400).json({ message: "Invalid input", data: null });
        }

        const newTodo = new Todo({ username: user_name, todo, status });
        await newTodo.save()
        res.status(201).json({ message: "Todo created successfully", data: newTodo });
    } catch (error) {
        console.error("Error creating todo:", error);
        res.status(500).json({ message: "Internal Server Error", data: null });
    }
});

// Get Todos by Username
app.get("/get_todos/:user_name", async (req, res) => {
    try {
        const { user_name } = req.params;
        const todos = await Todo.find({ username: user_name, isDeleted: false });
        if (!todos.length) {
            return res.status(404).json({ message: `No todos found for ${user_name}`, data: null });
        }
        res.status(200).json({ message: "Todos fetched successfully", data: todos });
    } catch (error) {
        console.error("Error fetching todos:", error);
        res.status(500).json({ message: "Internal Server Error", data: null });
    }
});

// Update Todo Status
app.patch("/update_todo/:user_name", async (req, res) => {
    try {
        const { user_name } = req.params;
        const { id, status } = req.body;

        if (!user_name || !id || !status) {
            return res.status(400).json({ message: "Invalid input", data: null });
        }

        const updatedTodo = await Todo.findOneAndUpdate(
            { username: user_name, _id: id },
            { $set: { status: status } },
            { new: true }
        );
        if (!updatedTodo) {
            return res.status(404).json({ message: "Todo not found", data: null });
        }

        res.status(200).json({ message: "Todo updated successfully", data: updatedTodo });
    } catch (error) {
        console.error("Error updating todo:", error);
        res.status(500).json({ message: "Internal Server Error", data: null });
    }
});

// Delete Todo
app.delete("/delete_todo/:user_name", async (req, res) => {
    try {
        const { user_name } = req.params;
        const { id } = req.body;

        if (!user_name || !id) {
            return res.status(400).json({ message: "Invalid input", data: null });
        }

        const deletedTodo = await Todo.findOneAndUpdate(
            { username: user_name, _id: id, isDeleted: false },
            { $set: { isDeleted: true } },
            { new: true }
        );

        if (!deletedTodo) {
            return res.status(404).json({ message: "Todo not found", data: null });
        }

        res.status(200).json({ message: "Todo deleted successfully", data: deletedTodo });
    } catch (error) {
        console.error("Error deleting todo:", error);
        res.status(500).json({ message: "Internal Server Error", data: null });
    }
});

