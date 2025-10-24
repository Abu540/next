"use client";
import { useCreate } from "@/hooks/todo/createTodo/useCreateTodo";
import { useForm } from "react-hook-form";

interface InputValues {
  name: string;
  image: string;
  price: number;
}
const Admin = () => {
  const { register, reset, handleSubmit } = useForm<InputValues>();
  const { mutate: create, isPending } = useCreate();
  const onSubmit = (data: InputValues) => {
    create(data);
    reset();
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("name")} type="text" placeholder="name" />
      <input {...register("image")} type="text" placeholder="image" />
      <input {...register("price")} type="text" placeholder="price" />
      <button type="submit">{isPending ? "Creating..." : "Create"}</button>
    </form>
  );
};

export default Admin;
