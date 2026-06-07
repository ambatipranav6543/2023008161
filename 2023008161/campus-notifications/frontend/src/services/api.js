import axios from "axios";

const API_URL = "http://localhost:5000/notifications";

export const fetchNotifications = async (params = {}) => {
  const response = await axios.get(API_URL, {
    params
  });

  return response.data.notifications;
};