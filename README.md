# LeadSync + Notes 🚀

A simple yet powerful Full-Stack CRM application designed to manage leads, add detailed notes, and generate AI-powered summaries instantly.

![LeadSync Dashboard](assets/dashboard.png)

## 🌟 Features

- **Lead Management**: Automatically fetches and displays leads from an external API (`jsonplaceholder`).
- **Smart Notes**: Add personal notes to any lead with ease.
- **AI Integration**: Instantly generate concise summaries of your notes using a simulated AI engine.
- **Data Persistence**: All notes and summaries are saved locally, ensuring your data isn't lost on refresh.
- **Modern UI**: Built with React and tailored CSS for a clean, responsive, and premium user experience.

![Note Modal](assets/modal.png)

## 🛠️ Tech Stack

- **Frontend**: React (Vite)
- **Backend**: Node.js, Express
- **Database**: Local JSON File Persistence
- **Styling**: Modern CSS3 (Variables, Flexbox, Animations)

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js installed on your machine.

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/Adityaagarwal12345/bookish-chainsaw.git
    cd bookish-chainsaw
    ```

2.  **Setup Backend**
    ```bash
    cd server
    npm install
    npm start
    ```
    *The server will start on `http://localhost:5000`*

3.  **Setup Frontend** (in a new terminal)
    ```bash
    cd client
    npm install
    npm run dev
    ```
    *The application will launch at `http://localhost:5173`*

## 📂 Project Structure

```
LeadSync-Notes/
├── client/           # React Frontend Application
├── server/           # Express Backend & API
│   ├── server.js     # Main server logic
│   ├── leads_data.json # Database file for notes
├── notes/            # Documentation
└── assets/           # Screenshots and static assets
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
