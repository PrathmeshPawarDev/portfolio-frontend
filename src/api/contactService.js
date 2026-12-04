import axios from "axios";

const API_URL = "http://localhost:8080/api/contact";

export const sendContactMessage = async (contactData) => {
    try {
        const response = await axios.post(API_URL, contactData);
        return response.data;
    }
    catch (error) {
        console.error("Error sending contact message:", error);
        throw error;
    }
};