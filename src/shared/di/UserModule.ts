import {LocalFileRepositoryImp} from "../../infrastructure/LocalFileRepositoryImp.ts";
import {GetUserByIdUseCase} from "../../application/GetUserByIdUseCase.ts";
import {GetUsersUseCase} from "../../application/GetUsersUseCase.ts";
import {UserController} from "../../infrastructure/UserController.ts";


const userRepository = new LocalFileRepositoryImp()

export const userModule = {
    userController: new UserController(),
    getUserByIdUseCase: new GetUserByIdUseCase(userRepository),
    getUsersUseCase: new GetUsersUseCase(userRepository),
}