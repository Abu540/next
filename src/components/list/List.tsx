"use client";
import { useDeleteTodo } from "@/hooks/todo/deleteTodo/DeleteTodo";
import { useGetOneTodo } from "@/hooks/todo/getOneTodo/GetOneTodo";
import Link from "next/link";

const List = () => {
  const { data: products, isLoading, isError, error } = useGetOneTodo();
  const { mutate: deleteTodo } = useDeleteTodo();
  if (isError) {
    return <h1>{error.message}</h1>;
  }
  if (isLoading) {
    return <h1>Loading...</h1>;
  }
  return (
    <section className="list">
      {products?.map((item) => (
        <div key={item._id}>
          <h2>{item.name}</h2>
          <img src={item.image} alt="" />
          <p>{item.price}</p>
          <button onClick={() => deleteTodo(item._id)}>Delete</button>
          <Link href={`/edit/${item._id}`}>Edit</Link>
        </div>
      ))}
    </section>
  );
};

export default List;
