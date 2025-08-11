import mongoose from "mongoose";
export const dBConnection = async () => {
    const database_name = "shortedUrlDatabase"
    const database_url = `mongodb://localhost:27017`
    try {
        await mongoose.connect(`${database_url}/${database_name}`)
        console.log(`MongoDB Connected Successfully`);
    } catch (error) {
        console.log("Failed to Connect Databasae");
    }
}