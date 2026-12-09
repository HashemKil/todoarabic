export interface UserAttribs{ //what it will be like when it comes out of db
        id: number;
        name: string;
        email: string;
        password: string;
        createdAt? : Date;
        updatedAt? : Date;
}

export interface RegisterInput{ //what the register is going to send
    name: string;
    email: string;
    password: string;
}

export interface LoginInput{ //what the login will send
    email:string;
    password:string;
}