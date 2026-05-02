const axios = require('axios');

async function getNotifications(token) {
    const res = await axios.get('http://20.207.122.201/evaluation-service/notifications', {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.data.notifications;
}

function getPriorityNotifications(notifications, topN = 10) {
    const weightMap = {
        'Placement': 3,
        'Result': 2,
        'Event': 1
    };

    notifications.sort((a, b) => {
        const weightA = weightMap[a.Type] || 0;
        const weightB = weightMap[b.Type] || 0;

        if (weightA !== weightB) {
            return weightB - weightA;
        }

        const timeA = new Date(a.Timestamp).getTime();
        const timeB = new Date(b.Timestamp).getTime();
        return timeB - timeA;
    });

    return notifications.slice(0, topN);
}

async function main() {
    const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJkczgyNTFAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwMjU4MywiaWF0IjoxNzc3NzAxNjgzLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiZDMxODM0ZDUtZjk5NS00ODQwLWFkNzAtMGY5NDdiYWQ2ZTQ3IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiZGV2cmFqIHNoYW5rYXIgc3V2YXJuYSIsInN1YiI6IjEwOTg5ZGViLWE3ZmYtNGI5Ni04YWY0LTgwNjcxOTRkOWQyYyJ9LCJlbWFpbCI6ImRzODI1MUBzcm1pc3QuZWR1LmluIiwibmFtZSI6ImRldnJhaiBzaGFua2FyIHN1dmFybmEiLCJyb2xsTm8iOiJyYTIzMTEwMDMwMTEwMjgiLCJhY2Nlc3NDb2RlIjoiUWticHhIIiwiY2xpZW50SUQiOiIxMDk4OWRlYi1hN2ZmLTRiOTYtOGFmNC04MDY3MTk0ZDlkMmMiLCJjbGllbnRTZWNyZXQiOiJwY25tUnRwbmJDeEZVRWNjIn0.AINMzcoYEEwYTYlYpCyBG-jZ77MoSlT7JRkQ7hEpCRA";

    try {
        const notifications = await getNotifications(TOKEN);
        const top10 = getPriorityNotifications(notifications, 10);
        
        console.log("Top 10 Notifications:");
        top10.forEach((n, index) => {
            console.log(`${index + 1}. [${n.Type}] ${n.Message} (${n.Timestamp})`);
        });
    } catch (e) {
        console.error(e.message);
    }
}

if (require.main === module) {
    main();
}

module.exports = { getPriorityNotifications };
