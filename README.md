# 🚀 Speed Converter - Premium Document Processing Engine

A high-velocity document conversion application that converts between multiple file formats (DOCX, PPTX, XLSX, PDF, PNG, JPG) using the CloudConvert API.

## ✨ Features

- 🎨 Modern glassmorphism UI with neon glow effects
- ⚡ Fast document conversion (Word → PDF, Excel → PDF, etc.)
- 🛡️ Secure file handling with temporary cleanup
- 📱 Fully responsive design
- 🔐 API key protected backend

## 📋 Supported Conversions

- **DOCX** → PDF, PPTX, XLSX
- **PPTX** → PDF, DOCX, XLSX
- **XLSX** → PDF, DOCX, PPTX
- **PDF** → DOCX, PPTX, XLSX, PNG, JPG

## 🛠️ Tech Stack

- **Backend**: Node.js + Express.js
- **File Upload**: Multer
- **Conversion**: CloudConvert API
- **Frontend**: HTML5 + CSS3 + Vanilla JavaScript

## 📦 Installation

### Prerequisites
- Node.js v18.0.0 or higher
- npm or yarn
- CloudConvert API Key (Get it free at https://cloudconvert.com)

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/luhurrashid316/www.speed_converter.git
   cd www.speed_converter
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env` file**
   ```bash
   cp .env.example .env
   ```

4. **Add your CloudConvert API Key**
   - Get your API key from https://cloudconvert.com/api
   - Edit `.env` and paste your key:
   ```
   CLOUDCONVERT_API_KEY=your_api_key_here
   PORT=3000
   ```

5. **Create uploads directory**
   ```bash
   mkdir uploads
   ```

6. **Start the server**
   ```bash
   npm start
   ```

7. **Open in browser**
   ```
   http://localhost:3000
   ```

## 🚀 Deployment

### Deploy to Heroku

```bash
heroku create your-app-name
heroku config:set CLOUDCONVERT_API_KEY=your_api_key
git push heroku main
```

### Deploy to Render

1. Connect your GitHub repo to Render
2. Set environment variable: `CLOUDCONVERT_API_KEY`
3. Deploy

### Deploy to Railway

```bash
railway link
railway variables set CLOUDCONVERT_API_KEY=your_api_key
railway up
```

## 📁 Project Structure

```
www.speed_converter/
├── server.js              # Express backend
├── package.json           # Dependencies
├── .env.example           # Environment template
├── .gitignore            # Git ignore file
├── README.md             # This file
└── public/
    ├── index.html        # Frontend UI
    ├── styles.css        # Styling
    └── app.js            # Client-side logic
```

## 🔌 API Endpoints

### POST `/api/convert`

Convert a document to another format.

**Request:**
- `document` (file): The file to convert
- `inputFormat` (string): Source format (docx, pptx, xlsx, pdf)
- `outputFormat` (string): Target format

**Response:**
```json
{
  "success": true,
  "downloadUrl": "https://cloudconvert.com/..."
}
```

## 🛡️ Security

- API key stored securely in environment variables
- Temporary files deleted after conversion
- CORS and input validation ready for production
- No sensitive data stored client-side

## 📝 License

MIT License - Feel free to use this project!

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## 📧 Support

For issues or questions, open a GitHub issue or contact the developer.

---

**Made with ❤️ by Speed Converter Team**