import axios from "axios";
import MinHeap from "./priorityQueue.js";

const API_URL =
    "http://4.224.186.213/evaluation-service/notifications";

const TYPE_WEIGHT = {
    Placement: 3,
    Result: 2,
    Event: 1
};

function calculateScore(notification) {
    const weight =
        TYPE_WEIGHT[notification.Type] || 0;

    const notificationTime = new Date(
        notification.Timestamp
    ).getTime();

    const now = Date.now();

    const ageMinutes =
        (now - notificationTime) / (1000 * 60);

    const recencyScore = Math.max(
        0,
        10000 - ageMinutes
    );

    return weight * 10000 + recencyScore;
}

export async function getTopNotifications(
    topN = 10
) {
    try {
        const response = await axios.get(API_URL);

        const notifications =
            response.data.notifications;

        const heap = new MinHeap(topN);

        for (const notification of notifications) {
            const score =
                calculateScore(notification);

            heap.insert({
                ...notification,
                score
            });
        }

        return heap.getTopItems();
    } catch (error) {
        console.error(
            "Failed to fetch notifications:",
            error.message
        );

        return [];
    }
}
try {
  const response = await axios.get(API_URL);
} catch (error) {
  console.log(error.response?.data);
  console.log(error.response?.headers);
}