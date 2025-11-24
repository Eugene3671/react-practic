
export interface UsersResponse{
    id: number;
    name: string;
    email: string;
    company: { name: string; };
}

export interface NewUser{
    name: string;
    email: string;
   
}

export interface Post{
    userId: number;
    id: number;
    title: string;
    body: string;
}