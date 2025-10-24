import { API } from "@/constant/Api";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { IGetResponse } from "./useOneTodo.types";

export const useGetOneTodo = () =>
  useQuery({
    queryKey: ["product"],
    queryFn: async () => {
      const response = await axios.get<IGetResponse>(API);
      return response.data.data;
    },
  });
