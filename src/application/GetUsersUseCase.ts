import type {UserRepository} from "../domain/UserRepository.ts";

export class GetUsersUseCase {
    constructor(private userRepository: UserRepository) {}

    async execute() {
        return this.userRepository.getAllUsers();
    }
}