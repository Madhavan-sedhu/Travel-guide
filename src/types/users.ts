export interface User{
    id:string;
    name:string;
    role:string;
    experience:number;
}

export type userInput = Omit<User, "id">;
export type userUpdates = Partial<userInput>;