import { API } from "@/constant/Api";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { IPostResponse, IProduct } from "./useCreateTodo.types";

export const useCreate = () =>
  useMutation<IPostResponse, Error, IProduct>({
    mutationKey: ["create"],
    mutationFn: async (body) => {
      const response = await axios.post(API, body);
      return response.data;
    },
  });
