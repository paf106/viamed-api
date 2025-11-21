import type {UserRepository} from "../domain/UserRepository.ts";

export class GetUserByIdUseCase {
    constructor(private userRepository: UserRepository) {}

    async execute(userId: number) {
        return this.userRepository.getUserById(userId);
    }
}