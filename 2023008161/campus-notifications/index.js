import { getTopNotifications } from "./services/notificationService.js";

async function main() {
    const notifications =
        await getTopNotifications(10);

    console.log(
        "\n===== PRIORITY INBOX =====\n"
    );

    notifications.forEach((item, index) => {
        console.log(
            `${index + 1}. ${item.Type}`
        );
        console.log(`ID: ${item.ID}`);
        console.log(
            `Message: ${item.Message}`
        );
        console.log(
            `Timestamp: ${item.Timestamp}`
        );
        console.log(
            `Priority Score: ${item.score}`
        );
        console.log("-------------------");
    });
}

main();