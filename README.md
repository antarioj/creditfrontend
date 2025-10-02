# Credit Repair Letter Generator - Frontend

A professional, multi-screen React application for generating legally compliant credit repair letters. This frontend interfaces with an n8n backend workflow that processes documents with OCR and generates credit repair letters using AI.

## Features

- **Multi-Screen Flow**: Intuitive 3-screen process (Input → Processing → Preview & Actions)
- **Form Validation**: Real-time validation for all required fields
- **File Upload**: Support for multiple file uploads (PDFs, images)
- **Professional Design**: Navy blue and emerald green theme with clean, card-based layout
- **API Integration**: Seamless connection to n8n webhook endpoint
- **Error Handling**: User-friendly error messages and retry capability
- **Responsive Design**: Works on desktop and mobile devices

## Design System

### Colors
- **Primary (Navy Blue)**: `#1A2B49` - Trust & professionalism
- **Secondary (Emerald Green)**: `#2E7D32` - Stability & finance
- **Background (Light Gray)**: `#F5F6FA` - Clean & neutral
- **Accent (Gold)**: `#C9A227` - Premium feel
- **Text (Dark Gray)**: `#333333` - Readability
- **Error (Red)**: `#C62828` - Error states

### Typography
- Font Family: Inter (sans-serif)
- Clean, modern, and highly legible

## Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

## Configuration

The application is pre-configured with the n8n webhook URL in `.env` file. To change it, edit:

```env
VITE_N8N_WEBHOOK_URL=https://n8n.srv809163.hstgr.cloud/webhook-test/49206223-374b-4991-949b-8431e158d06f
```

## Backend Integration

### Expected API Response Format

The n8n webhook should return a JSON response with the following structure:

```json
{
  "letterContent": "The generated credit repair letter text...",
  "pdfUrl": "https://your-storage.com/generated-letter.pdf"
}
```

Alternative field names are also supported:
- `letter` instead of `letterContent`
- `pdf_url` instead of `pdfUrl`

### Request Format

The frontend sends data as `multipart/form-data` with:
- Form fields: `name`, `email`, `address`, `phone`, `ssnLast4`
- Files: `file0`, `file1`, `file2`, etc.

## User Flow

1. **Screen 1 - Input Form**: User fills out personal information and uploads documents
2. **Screen 2 - Processing**: Animated loader while backend processes the request
3. **Screen 3 - Preview & Actions**: View generated letter and download PDF

## Project Structure

```
src/
├── components/
│   ├── InputForm.jsx          # Form input screen
│   ├── InputForm.css
│   ├── Processing.jsx         # Loading screen
│   ├── Processing.css
│   ├── PreviewActions.jsx     # Letter preview & download
│   ├── PreviewActions.css
│   ├── ErrorBanner.jsx        # Error notification
│   └── ErrorBanner.css
├── App.jsx                    # Main app with screen routing
├── App.css
├── index.css                  # Global styles
└── main.jsx                   # App entry point
```

## Error Handling

The application handles errors gracefully with:
- Form validation for required fields
- User-friendly error messages
- Automatic retry capability
- Red banner notifications for API errors

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
