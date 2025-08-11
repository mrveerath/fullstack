import mongoose from "mongoose";

export async function connectDb() {
    const databaseUrl = `mongodb://localhost:27017`
    const databaseName = "todos"
    try {
        await mongoose.connect(`${databaseUrl}/${databaseName}`)
        console.log("database connected successfully");
    } catch (error) {
        console.log(error);
    }
}