import {userModule} from "../shared/di/UserModule.ts";
import type {Request, Response} from "express";

export class UserController {

    async getAllUsers(req: Request, res: Response) {
        const users = await userModule.getUsersUseCase.execute();
        res.json(users);
    }

    async getUserById(req: Request, res: Response) {
        const {id} = req.params;
        const user = await userModule.getUserByIdUseCase.execute(Number(id));
        if (user) {
            return res.json(user);
        }else{
            return res.status(404).json({message: "User not found"});
        }

    }


}