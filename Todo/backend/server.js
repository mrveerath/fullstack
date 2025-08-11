import { app } from "./app.js";
import { connectDb } from "./database.js";
const port = 5555
connectDb()
    .then(() => {
        app.on("error", () => {
            console.log("Failed To Listen App");
        })
        app.listen(port, () => {
            console.log("App Is successfully Listening At port :", port);
        })
    })
    .catch((error) => {
        console.log(error);
    })
