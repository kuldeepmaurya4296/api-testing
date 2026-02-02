import axios from "axios";

export const executeRequest = async (request) => {
    // request: { url, method, headers, params, body }
    try {
        const response = await axios.post("/api/proxy", request);
        return response.data;
    } catch (error) {
        console.error("API Execution Error:", error);
        return {
            status: 0,
            statusText: "Network Error",
            data: error.message,
            duration: 0,
            size: 0
        };
    }
};
