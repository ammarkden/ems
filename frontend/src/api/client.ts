import axios from "axios";

type FetchDataParams = {
  method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  endpoint: string;
  data?: unknown;
  headers?: Record<string, string>;
};

const fetchData = async ({
  method,
  endpoint,
  data,
  headers = {},
}: FetchDataParams) => {
  const user = localStorage.getItem("token");
  const url = `http://localhost:3000/${endpoint}`;

  let token = "";

  if (user) {
   token = user;
  }

  // ✅ detect if FormData (image upload)
  const isFormData = data instanceof FormData;

  const request = {
    method,
    url,
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }), // 🔥 FIX
      Accept: "*/*",
      ...headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(method !== "GET" && data ? { data } : {}),
  };

  try {
    const response = await axios(request);
    return response;
  } catch (error) {
    console.log("API ERROR:", error?.response?.data || error.message);
    throw error;
  }
};

export default fetchData;