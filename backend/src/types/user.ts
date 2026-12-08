export interface UserAttribs{ //what it will be like when it comes out of db
        id: number;
        name: string;
        email: string;
        password: string;
        token: String;
        createdAt? : Date;
        updatedAt? : Date;
}

export interface RegisterInput{
    name: string;
    email: string;
    password: string;
}

export interface LoginInput{
    email?:string;
    password?:string;
}