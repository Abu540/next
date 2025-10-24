import { API } from "@/constant/Api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export const useEditTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["edit-todo"],
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const response = await axios.patch(`${API}/${id}`, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["product"]);
    },
    onError: (error) => {
      console.error("Ошибка при редактировании товара:", error);
    },
  });
};
