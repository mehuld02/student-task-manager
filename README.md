# Student Task Manager (SPA)
# 1. Project Title & Goal

Student Task Manager is a full-stack Single Page Application that allows students to add, view, and delete homework tasks dynamically without refreshing the page.

# 2. Setup Instructions
## Prerequisites

- Node.js installed on your system

## Steps to Run the Project  
npm install
node server.js

## Open in Browser
http://localhost:3000

# 3. The Logic (How I Thought)
## Why did I choose this approach?

I used Node.js with Express to create a lightweight backend API and stored tasks in a local JSON file to keep the project simple and dependency-free.
The frontend uses HTML, CSS, and Vanilla JavaScript to dynamically interact with the backend using REST APIs, making the application a true Single Page Application.  

## What was the hardest bug you faced, and how did you fix it?

The most challenging issue was updating the task list dynamically after adding or deleting tasks.
This was fixed by re-fetching tasks from the backend after every operation and updating the DOM using JavaScript without refreshing the page.  

# 4. Output Screenshots
![Task Manager Output](screenshots/image.png)  

# 5. Future Improvements

 If I had two more days, I would:

- Add task completion functionality

- Implement edit task feature

- Replace JSON storage with SQLite

- Add user authentication

- Improve UI with animations and dark mode
