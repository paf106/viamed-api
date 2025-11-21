import type {User} from "./User.ts";

export interface UserRepository {
    getUserById(userId: number): Promise<User>;

    getAllUsers(): Promise<User[]>;
}