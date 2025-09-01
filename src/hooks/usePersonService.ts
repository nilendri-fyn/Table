import { useQuery } from "@tanstack/react-query";
import { Person } from "./usePerson";

export const useGetAllPersonService = () => {
  const GetAllPerson = useQuery({
    queryKey: ["person"],
    queryFn:Person
  });
  return {
    service: { GetAllPerson },
  };
};
