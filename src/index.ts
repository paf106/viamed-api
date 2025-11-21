import express, {type Application} from "express";
import cors from "cors"
import {userModule} from "./shared/di/UserModule.ts";


const app: Application = express()
const PORT = process.env.PORT || 3000

app.use(express.json())
app.use(cors())

app.get("/usuarios", userModule.userController.getAllUsers)

app.get("/usuarios/:id", userModule.userController.getUserById)

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})