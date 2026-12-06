import { useQuery } from "@tanstack/react-query";
import api from "../lib/axios";

const DashboardPage = () => {
  const { data, isPending, isError } = useQuery({
    queryKey: ["health"],
    queryFn: async () => {
      const response = await api.get("/health");
      return response.data;
    },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold">Dashboard Overview</h1>

      {isPending && <p>Connecting to backend...</p>}

      {isError && (
        <p className="text-danger">Backend connection failed</p>
      )}

      {data && (
        <p className="mt-2 text-success">{data.message}</p>
      )}
    </div>
  );
};

export default DashboardPage;