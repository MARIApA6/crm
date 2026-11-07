import React from "react";
import { useForm } from "react-hook-form";

export default function UserForm({ onAddUser }) {
    const { register, handleSubmit, rest } = useForm();

    const inSubmit = (data) => {
        const newUser = {
            ...data,
            createAt: new data().toISOString()
        };
        onAddUser(newUser);//Pass to parents or API
        //  resizeTo();// clear form
    };
    return (
        <form onSubmit={handleSubmit(inSubmit)}>
            <input{...register("name")} placeholder="name" required />
            <input{...register("email")} placeholder="Email" type="email" required />
            <button type="submit">Add User</button>
        </form>
    );
}