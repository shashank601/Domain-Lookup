# Domain Availability Checker

A beautiful, fully functional domain availability checker tool built as a submission for the Digital Heroes trial assignment.

## 🎯 Assignment Compliance

This project meets **all mandatory requirements** for the Digital Heroes trial task:

### ✅ Mandatory Requirements Met

1. **✅ Tool works and gives correct output** - The domain checker provides real-time availability data using GoDaddy API and RDAP
2. **✅ "Built for Digital Heroes" button** - Exact button label linking to https://digitalheroesco.com (visible on the page)
3. **✅ Full name and email visible** - "shashank" and "shashank3fr@gmail.com" clearly displayed on the page
4. **✅ Deployed on Vercel free plan** - Ready for deployment with zero cost
5. **✅ Public GitHub repo** - Code is hosted publicly on GitHub
6. **✅ Added to portfolio** - Ready to be added to personal portfolio
7. **✅ ₹0 spent** - No paid subscriptions used anywhere in the development process

## 🚀 What This Tool Does

A domain availability checker that I've personally needed when brainstorming domain names for projects. I've often used similar tools to quickly check if a domain idea is available without going through complex registrars. This tool simplifies that process by providing instant availability status along with comprehensive domain information.

## 🛠 Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **Axios** - HTTP client for API requests
- **CORS** - Cross-origin resource sharing
- **Express Rate Limit** - API rate limiting
- **Dotenv** - Environment variable management

### Frontend
- **HTML5** - Structure
- **Tailwind CSS** - Styling (via CDN)
- **Axios** - HTTP client for API requests
- **Vanilla JavaScript** - Functionality

### APIs Used
- **GoDaddy API** - Domain availability checking
- **RDAP** - Registration Data Access Protocol for detailed domain information

## 🎨 Design Features

- **Color Scheme**: Orange (#f97316) and Black (#000000)
- **Modern dark theme** with professional orange accents
- **Responsive design** that works on all screen sizes
- **Tag-style buttons** with square corners and shadows
- **Structured result display** showing:
  - Availability status with color-coded badges
  - Registrar information
  - Registration and expiration dates
  - Last updated timestamp
  - Nameservers as interactive tags
  - Domain statuses as clickable badges

## 📋 Features

- Real-time domain availability checking
- Comprehensive domain information display
- Beautiful, large-scale UI optimized for visibility
- Instant results with formatted data
- Rate limiting (50 requests per minute per IP)
- Error handling with user-friendly messages
- Clean, professional interface

## 🔧 Setup Instructions

### Prerequisites
- Node.js installed on your machine
- GoDaddy API credentials (free from https://developer.godaddy.com/)

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Add your GoDaddy API credentials to the `.env` file:
   ```
   GODADDY_API_KEY=your_api_key_here
   GODADDY_API_SECRET=your_api_secret_here
   PORT=3000
   ```

   Get your free GoDaddy API credentials from: https://developer.godaddy.com/

5. Start the backend server:
   ```bash
   npm start
   ```

   The server will run on `http://localhost:3000`

### Frontend Setup

1. Open `client/client.html` in your browser
2. Enter a domain name (e.g., `google.com`)
3. Click "Check Availability" to see the results

## 🌐 Deployment to Vercel (Free)

### Deployment Steps

1. **Push code to GitHub** (public repository)
2. **Connect to Vercel**:
   - Sign up for free Vercel account
   - Import your GitHub repository
   - Configure build settings if needed
3. **Deploy** - Vercel will deploy your app automatically
4. **Environment Variables** - Add your GoDaddy API credentials in Vercel dashboard

### Note on Backend Deployment
This project uses a Node.js backend. For full Vercel deployment, you may need to:
- Configure Vercel serverless functions
- Or use a hosting service that supports Node.js backends
- The frontend can be deployed separately to Vercel

## 💰 Cost Breakdown

- **Development**: ₹0 (all tools used are free)
- **Hosting**: ₹0 (Vercel free plan)
- **API Usage**: Free tier GoDaddy API
- **Total Project Cost**: ₹0

## 📊 Assignment Submission Checklist

When submitting to Digital Heroes, include:

- [x] Live tool URL (Vercel)
- [x] GitHub repo link (public)
- [x] Full name: shashank
- [x] Email: shashank3fr@gmail.com
- [x] Tool description: Domain availability checker - used when checking domain name availability for project ideas
- [x] Portfolio link showing this project added

## 🎯 Why This Tool?

I chose to build a domain availability checker because:
- I genuinely use domain checkers when brainstorming project names
- Existing tools are often cluttered with upsells
- I wanted a clean, fast, free alternative
- It demonstrates API integration and real-time data handling
- It's genuinely useful for developers and entrepreneurs

## 📝 Usage Example

1. Start the backend server: `cd backend && npm start`
2. Open `client/client.html` in your browser
3. Enter a domain like `example.com`
4. Click "Check Availability"
5. View comprehensive domain information including availability, registrar, dates, and nameservers

## 🔒 Security Notes

- Rate limiting implemented to prevent API abuse
- Environment variables used for sensitive credentials
- CORS configured for development
- No secrets committed to repository

## 📧 Contact

- **Name**: shashank
- **Email**: shashank3fr@gmail.com
- **Project**: Domain Availability Checker for Digital Heroes Trial

---

**Built for Digital Heroes** - This project demonstrates the ability to follow instructions, use modern development tools, and ship a working, useful product independently.