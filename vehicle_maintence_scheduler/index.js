const axios = require('axios');

async function getDepots(token) {
    const res = await axios.get('http://20.207.122.201/evaluation-service/depots', {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.data.depots;
}

async function getVehicles(token) {
    const res = await axios.get('http://20.207.122.201/evaluation-service/vehicles', {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.data.vehicles;
}

function scheduleVehicles(vehicles, totalBudget) {
    const dp = Array(totalBudget + 1).fill(0);
    const selectedTasks = Array(totalBudget + 1).fill().map(() => []);

    for (let i = 0; i < vehicles.length; i++) {
        const { TaskID, Duration, Impact } = vehicles[i];
        for (let w = totalBudget; w >= Duration; w--) {
            if (dp[w - Duration] + Impact > dp[w]) {
                dp[w] = dp[w - Duration] + Impact;
                selectedTasks[w] = [...selectedTasks[w - Duration], TaskID];
            }
        }
    }

    return {
        maxImpact: dp[totalBudget],
        selectedTaskIDs: selectedTasks[totalBudget]
    };
}

async function main() {
    const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJkczgyNTFAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwMjU4MywiaWF0IjoxNzc3NzAxNjgzLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiZDMxODM0ZDUtZjk5NS00ODQwLWFkNzAtMGY5NDdiYWQ2ZTQ3IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiZGV2cmFqIHNoYW5rYXIgc3V2YXJuYSIsInN1YiI6IjEwOTg5ZGViLWE3ZmYtNGI5Ni04YWY0LTgwNjcxOTRkOWQyYyJ9LCJlbWFpbCI6ImRzODI1MUBzcm1pc3QuZWR1LmluIiwibmFtZSI6ImRldnJhaiBzaGFua2FyIHN1dmFybmEiLCJyb2xsTm8iOiJyYTIzMTEwMDMwMTEwMjgiLCJhY2Nlc3NDb2RlIjoiUWticHhIIiwiY2xpZW50SUQiOiIxMDk4OWRlYi1hN2ZmLTRiOTYtOGFmNC04MDY3MTk0ZDlkMmMiLCJjbGllbnRTZWNyZXQiOiJwY25tUnRwbmJDeEZVRWNjIn0.AINMzcoYEEwYTYlYpCyBG-jZ77MoSlT7JRkQ7hEpCRA";
    
    try {
        const depots = await getDepots(TOKEN);
        const vehicles = await getVehicles(TOKEN);
        const totalBudget = depots.reduce((sum, depot) => sum + depot.MechanicHours, 0);
        const result = scheduleVehicles(vehicles, totalBudget);
        
        console.log(`Total Budget: ${totalBudget}`);
        console.log(`Max Impact: ${result.maxImpact}`);
        console.log(`Vehicles Scheduled: ${result.selectedTaskIDs.length}`);
        console.log("Selected Tasks:", result.selectedTaskIDs);
    } catch (e) {
        console.error(e.message);
    }
}

if (require.main === module) {
    main();
}

module.exports = { scheduleVehicles };
