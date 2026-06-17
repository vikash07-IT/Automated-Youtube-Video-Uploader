# 🎥 AI YouTube Uploader

An AI-powered YouTube video uploader built using **HTML, CSS, JavaScript, n8n, Google Drive, Google Gemini AI, and YouTube Data API**.

## 🚀 Features

* Upload videos directly from a web interface
* Store uploaded videos in Google Drive
* Automatically analyze video content using AI
* Generate optimized YouTube titles
* Generate SEO-friendly descriptions
* Generate AI-based thumbnail prompts
* Upload videos directly to YouTube
* Fully automated workflow using n8n

## 🛠️ Tech Stack

### Frontend

* HTML5
* CSS3
* JavaScript

### Automation

* n8n Workflow Automation

### APIs & Services

* Google Drive API
* Google Gemini AI
* YouTube Data API v3

## 📋 Workflow

1. User selects a video from the browser.
2. Video is sent to an n8n webhook.
3. n8n uploads the video to Google Drive.
4. Video content is analyzed using Gemini AI.
5. AI generates:

   * YouTube Title
   * YouTube Description
   * Thumbnail Prompt
6. Video metadata is combined.
7. Video is uploaded automatically to YouTube.
8. User receives a success response.

## 📁 Project Structure

```text
yt-uploader/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## ⚙️ Setup

### Clone Repository

```bash
git clone https://github.com/your-username/yt-uploader.git
```

### Open Project

```bash
cd yt-uploader
```

### Run

Open `index.html` using Live Server in VS Code.

## 🔗 n8n Configuration

Configure the webhook URL inside `script.js`:

```javascript
const response = await fetch(
  "YOUR_N8N_WEBHOOK_URL",
  {
    method: "POST",
    body: formData
  }
);
```

## 📸 Screenshots
<img width="710" height="361" alt="Screenshot 2026-06-18 031224" src="https://github.com/user-attachments/assets/1e00484e-6cce-419d-8f3e-b91a7edb1fde" />
<img width="1528" height="563" alt="Screenshot 2026-06-18 031835" src="https://github.com/user-attachments/assets/a25db37e-8de8-4f58-b3e8-d1c42d3eecda" />
<img width="1406" height="437" alt="Screenshot 2026-06-18 031911" src="https://github.com/user-attachments/assets/8abaff30-7872-40f1-bb67-545473767558" />


## 🔮 Future Improvements

* AI Thumbnail Generation
* Automatic Tag Generation
* Multi-language Content Support
* Bulk Video Upload
* Video Scheduling
* Analytics Dashboard

## 👨‍💻 Author

**Vikash Kumar**

B.Tech Information Technology

Full Stack & MERN Stack Developer

## 📄 License

This project is licensed under the MIT License.
