import type { category } from "../types/category";
import { api } from "./api";


export const getCategories = async (): Promise<category[]> => {
   try {
    const response = await api.get<string[]>('/categories');
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};