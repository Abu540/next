import { API } from "@/constant/Api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export const useDeleteTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["delete-todo"],
    mutationFn: async (id: number) => {
      await axios.delete(`${API}/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["product"]);
    },
    onError: (error) => {
      console.error("Ошибка при удалении:", error);
    },
  });
};
