import axios from "axios";
import type { NewUser, Post, UsersResponse } from "../type";


export async function addUser(newUser: NewUser) {
  const res = await axios.post('https://jsonplaceholder.typicode.com/users', newUser);
  return res.data; 
}

export async function fetchUsers(query: string) {
  const res = await axios.get<UsersResponse[]>(
    "https://jsonplaceholder.typicode.com/users",
    {
      params:{ name_like: query },
    }
  );
  return res.data;
}

export async function fetchPosts(page:number) {
  const res = await axios.get<Post[]>(
    "https://jsonplaceholder.typicode.com/postshttps://jsonplaceholder.typicode.com/posts",
    {
      params: {
        _limit: 10,
        _page: page,
       },
    }
  );
  return res.data;
}