import type {UserRepository} from "../domain/UserRepository.ts";
import type {User} from "../domain/User.ts";
import fs from "node:fs";
import csv from "csv-parser";

export class LocalFileRepositoryImp implements UserRepository {

    private readCsvFile(): Promise<User[]> {
        return new Promise((resolve, reject) => {
            let users: User[] = [];

            fs.createReadStream("./users.csv")
                .pipe(csv())
                .on("data", (row: User) => {

                    const user = {
                        id: Number(row.id),
                        name: row.name,
                        email: row.email,
                        age: Number(row.age)
                    }
                    users.push(user)
                })
                .on("end", () => {
                    resolve(users)
                })
                .on("error", (error) => {
                    console.error("Error reading CSV file:", error)
                    reject(error)
                })
        })
    }

    getAllUsers(): Promise<User[]> {
        return this.readCsvFile();
    }

    async getUserById(userId: number): Promise<User> {

        const users = await this.readCsvFile()

        return Promise.resolve(users.find(user => user.id === userId) as User)
    }

}