export interface UserAttribs{ //what it will be like when it comes out of db
        id: number;
        name: string;
        email: string;
        createdAt? : Date;
        updatedAt? : Date;
}

export interface MakeUserInput{
    name: string;
    email: string;
}

export interface UpdateUser{
    title?:string;
    description?:string;
}