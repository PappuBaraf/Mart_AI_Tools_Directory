🤖 Mart AI - Your Personal AI Tools Directory
Welcome to Mart AI, a curated directory of powerful and innovative AI tools designed for professionals, developers, and creators. This project is a client-side web application built to provide a fast, intuitive, and efficient experience for discovering the best AI software available.

🌟 Core Features
Curated Collection: A hand-picked list of over 100 high-quality AI tools.

Intuitive Search & Filter: Easily find the exact tool you need with a powerful search bar and category filters.

Responsive & Modern Design: A clean, attractive interface that works perfectly on desktops, tablets, and mobile devices.

Dark Mode Compatible: A beautiful and readable experience in any lighting condition.

Lightweight & Fast: Built with a focus on client-side performance for instant loading and filtering.

🎯 Project Goals
The primary goal of Mart AI was to design and implement a highly functional, client-side prototype of a tool directory. The aim was to create a user experience that is fast, intuitive, and efficient for discovering digital tools. This project showcases skills in front-end development, data management with JSON, and modern UI/UX design principles.

📁 Simplified Project Structure
This project uses a clean and straightforward file structure, making it easy to manage and understand.

mart-ai-project/
├── index.html         # Main page content
├── style.css          # All styles and themes
├── script.js          # Filtering, search, and dynamic rendering
├── links.json         # The database for all AI tools
├── validate-links.js  # Script to check for broken or duplicate links
├── manifest.json      # Progressive Web App (PWA) settings
└── assets/            # Folder for images and icons

🚀 Development & Maintenance
How to Run Locally
You can run this project in multiple ways:

Simply open index.html in your preferred browser.

Or use a local development server:

# Using Node.js (if installed):
npx serve .

# Using PHP (if installed):
php -S localhost:8000

Making Changes
Edit links.json to add or modify tools.

Modify style.css or script.js to change the appearance or functionality.

Run Validation Scripts
This project includes scripts to ensure the data quality of links.json. This requires Node.js to be installed.

# Validate all links and check for duplicates
node validate-links.js

# Check for duplicate tools only (faster)
node validate-links.js --duplicates-only

🔧 Validation & Quality Assurance
This project includes automated validation to maintain high quality.

Automated Checks
The validate-links.js script checks for:

Duplicate Tools: Ensures no duplicate titles or URLs exist across categories.

Broken Links: Verifies that all tool URLs are active and reachable.

Data Structure: Confirms the links.json file is correctly formatted.

📚 Current Categories
The tools are organized into the following categories for easy navigation:

AI Writing & Content ✍️

AI Design & Images 🎨

AI Presentations 📊

AI Coding & Development 💻

AI Video & Audio 🎬

AI Productivity ⚡

AI Entertainment 😂

AI Model Prototyping 🧪

AI Game & Strategy 🎮

AI Local Models 🖥️

👨‍💻 About the Creator
This project was created by Pappu, a student at the Finolex Academy of Management and Technology, Ratnagiri, from the CSE (AI & ML) Department.

📄 License
This project is for personal and educational use. Please refer to the license file for more details.