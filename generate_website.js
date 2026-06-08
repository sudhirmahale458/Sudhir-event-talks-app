const fs = require("fs");

const talksData = [
    {
        id: "talk1",
        title: "Introduction to Serverless Architectures",
        speakers: ["Alice Johnson"],
        category: ["Cloud", "Backend", "Serverless"],
        duration: 60, // minutes
        description: "An overview of serverless computing, its benefits, drawbacks, and common use cases. We'll explore AWS Lambda, Google Cloud Functions, and Azure Functions."
    },
    {
        id: "talk2",
        title: "Deep Dive into Modern JavaScript Features",
        speakers: ["Bob Williams"],
        category: ["Frontend", "JavaScript"],
        duration: 60,
        description: "Explore the latest features in ECMAScript, including optional chaining, nullish coalescing, and dynamic imports. Learn how to write cleaner and more efficient JavaScript."
    },
    {
        id: "talk3",
        title: "Securing Your Web Applications: Best Practices",
        speakers: ["Carol Davis", "David Lee"],
        category: ["Security", "Web Development"],
        duration: 60,
        description: "A comprehensive guide to securing web applications against common threats like XSS, CSRF, and SQL injection. We'll cover authentication, authorization, and secure coding practices."
    },
    {
        id: "talk4",
        title: "Optimizing Frontend Performance",
        speakers: ["Eve Martinez"],
        category: ["Frontend", "Performance"],
        duration: 60,
        description: "Techniques and tools to boost your web application's performance. Learn about lazy loading, code splitting, image optimization, and critical rendering path improvements."
    },
    {
        id: "talk5",
        title: "Introduction to Containerization with Docker",
        speakers: ["Frank White"],
        category: ["DevOps", "Containers"],
        duration: 60,
        description: "Get started with Docker. Understand containers, images, Dockerfiles, and how to containerize your applications for consistent deployment."
    },
    {
        id: "talk6",
        title: "Building Real-time Applications with WebSockets",
        speakers: ["Grace Taylor", "Henry Clark"],
        category: ["Backend", "Real-time", "WebSockets"],
        duration: 60,
        description: "Learn how to build interactive, real-time features using WebSockets. We'll cover the basics of WebSocket communication and demonstrate practical examples."
    }
];

function generateSchedule(talks) {
    let currentTime = new Date();
    currentTime.setHours(10, 0, 0, 0); // Start at 10:00 AM

    const schedule = [];
    const lunchBreakDuration = 60; // minutes
    const transitionDuration = 10; // minutes
    let talksProcessed = 0;

    for (let i = 0; i < talks.length; i++) {
        const talk = talks[i];

        if (talksProcessed === 3) { // Insert lunch break after the 3rd talk
            const lunchStartTime = new Date(currentTime);
            const lunchEndTime = new Date(currentTime.getTime() + lunchBreakDuration * 60 * 1000);
            schedule.push({
                type: "break",
                title: "Lunch Break",
                startTime: lunchStartTime.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
                endTime: lunchEndTime.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
                duration: lunchBreakDuration
            });
            currentTime = new Date(lunchEndTime);
        }

        const talkStartTime = new Date(currentTime);
        const talkEndTime = new Date(currentTime.getTime() + talk.duration * 60 * 1000);

        schedule.push({
            type: "talk",
            ...talk,
            startTime: talkStartTime.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
            endTime: talkEndTime.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })
        });

        currentTime = new Date(talkEndTime);
        talksProcessed++;

        if (i < talks.length - 1) { // Add transition time after each talk, except the last one
            currentTime = new Date(currentTime.getTime() + transitionDuration * 60 * 1000);
        }
    }
    return schedule;
}

const generatedSchedule = generateSchedule(talksData);

const css = `
    body {
        font-family: 'Arial', sans-serif;
        margin: 0;
        padding: 0;
        background-color: #f4f4f4;
        color: #333;
    }
    .container {
        max-width: 960px;
        margin: 20px auto;
        padding: 20px;
        background-color: #fff;
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
    h1 {
        color: #333;
        text-align: center;
        margin-bottom: 30px;
    }
    .search-bar {
        margin-bottom: 20px;
        text-align: center;
    }
    .search-bar input {
        width: 80%;
        padding: 10px;
        border: 1px solid #ddd;
        border-radius: 4px;
        font-size: 16px;
    }
    .schedule-item {
        background-color: #e9e9e9;
        border-left: 5px solid #007bff;
        margin-bottom: 15px;
        padding: 15px;
        border-radius: 5px;
        display: flex;
        align-items: flex-start;
    }
    .schedule-item.break {
        border-left: 5px solid #ffc107;
        background-color: #fff3cd;
    }
    .schedule-time {
        font-weight: bold;
        color: #007bff;
        flex-shrink: 0;
        width: 120px;
    }
    .schedule-item.break .schedule-time {
        color: #ffc107;
    }
    .schedule-details {
        margin-left: 20px;
    }
    .schedule-details h3 {
        margin-top: 0;
        color: #0056b3;
    }
    .schedule-item.break .schedule-details h3 {
        color: #e0a800;
    }
    .schedule-details p {
        margin: 5px 0;
        font-size: 0.9em;
    }
    .schedule-details .speakers {
        font-style: italic;
        color: #555;
    }
    .schedule-details .categories span {
        display: inline-block;
        background-color: #007bff;
        color: white;
        padding: 3px 8px;
        border-radius: 12px;
        font-size: 0.8em;
        margin-right: 5px;
        margin-bottom: 5px;
    }
    .schedule-item.break .categories span {
        background-color: #ffc107;
        color: #333;
    }
    .no-results {
        text-align: center;
        padding: 20px;
        font-size: 1.2em;
        color: #666;
    }
    @media (max-width: 600px) {
        .schedule-item {
            flex-direction: column;
            align-items: center;
            text-align: center;
        }
        .schedule-time {
            margin-bottom: 10px;
        }
        .schedule-details {
            margin-left: 0;
        }
    }
`;

const js = `
    const allTalks = ${JSON.stringify(generatedSchedule, null, 2)};

    function renderSchedule(talksToRender) {
        const scheduleContainer = document.getElementById('schedule');
        scheduleContainer.innerHTML = ''; // Clear previous results

        if (talksToRender.length === 0) {
            scheduleContainer.innerHTML = '<p class="no-results">No talks found matching your search criteria.</p>';
            return;
        }

        talksToRender.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.classList.add('schedule-item');
            if (item.type === 'break') {
                itemDiv.classList.add('break');
                itemDiv.innerHTML = '<div class="schedule-time">' + item.startTime + ' - ' + item.endTime + '</div>' +
                                    '<div class="schedule-details">' +
                                        '<h3>' + item.title + '</h3>' +
                                        '<p>Duration: ' + item.duration + ' minutes</p>' +
                                    '</div>';
            } else {
                const categoriesHtml = item.category.map(cat => '<span>' + cat + '</span>').join('');
                itemDiv.innerHTML = '<div class="schedule-time">' + item.startTime + ' - ' + item.endTime + '</div>' +
                                    '<div class="schedule-details">' +
                                        '<h3>' + item.title + '</h3>' +
                                        '<p class="speakers">' + item.speakers.join(' and ') + '</p>' +
                                        '<p>' + item.description + '</p>' +
                                        '<p class="categories">' + categoriesHtml + '</p>' +
                                    '</div>';
            }
            scheduleContainer.appendChild(itemDiv);
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        renderSchedule(allTalks);

        const searchInput = document.getElementById('search-category');
        searchInput.addEventListener('keyup', (event) => {
            const searchTerm = event.target.value.toLowerCase();
            const filteredTalks = allTalks.filter(item => {
                if (item.type === 'break') return true; // Always show breaks
                return item.category.some(cat => cat.toLowerCase().includes(searchTerm));
            });
            renderSchedule(filteredTalks);
        });
    });
`;

const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tech Talks Event Schedule</title>
    <style>
        ${css}
    </style>
</head>
<body>
    <div class="container">
        <h1>Tech Talks: A Day of Innovation</h1>

        <section class="search-bar">
            <input type="text" id="search-category" placeholder="Search by category (e.g., Cloud, Frontend)...">
        </section>

        <section id="schedule">
            <!-- Schedule items will be rendered here by JavaScript -->
        </section>
    </div>

    <script>
        ${js}
    </script>
</body>
</html>
`;

fs.writeFileSync("index.html", htmlContent);
console.log("index.html generated successfully!");