import { API } from "@/constant/Api";
import { useEditTodo } from "@/hooks/todo/editTodo/EditTodo";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

interface FormValues {
  name: string;
  image: string;
  price: number;
}

const Edit = () => {
  const { query } = useRouter();
  const { id } = query;

  const { data: todo } = useQuery({
    queryKey: ["todo", id],
    queryFn: async () => {
      const { data } = await axios.get(`${API}/${id}`);
      return data.data;
    },
  });

  const { register, handleSubmit, reset } = useForm<FormValues>();
  useEffect(() => {
    if (todo) {
      reset(todo);
    }
  }, [todo, reset]);

  const { mutate: editTodo } = useEditTodo();
  const router = useRouter();

  const onSubmit = (formData: FormValues) => {
    editTodo(
      { id: String(id), data: formData }
          {
            onSuccess: () => {
              router.push("/list");
            },
          }
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("name")} type="text" placeholder="Name" />
      <input {...register("image")} type="text" placeholder="Image URL" />
      <input
        {...register("price", { valueAsNumber: true })}
        type="number"
        placeholder="Price"
      />
      <button type="submit">Save</button>
    </form>
  );
};

export default Edit;
