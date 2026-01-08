# Call Analytics Platform

A comprehensive call tracking and analytics platform built with Next.js, TypeScript, and Tailwind CSS. Track, analyze, and optimize your inbound call campaigns ROI.

## Features

### Marketing Website
- **Home Page**: Hero section with call-to-action and feature showcase
- **Pricing Page**: Three-tier pricing plans (Starter, Pro, Agency) with yearly/monthly toggle
- **Features Page**: Detailed feature listing and descriptions

### Dashboard
- **Call Tracking**: Track and manage all incoming calls
- **Phone Numbers**: Manage tracking phone numbers
- **Call Flows**: Create and configure call routing flows
- **Reports & Analytics**: Comprehensive reporting with charts and export options
- **Messages**: Two-way SMS messaging
- **Settings**: Account management, plan upgrades, and integrations

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js
- **Charts**: Recharts
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Call-Analytics
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your configuration:
- `NEXTAUTH_URL`: Your application URL (e.g., http://localhost:3000)
- `NEXTAUTH_SECRET`: A random secret string (generate one with `openssl rand -base64 32`)

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
app/
├── (marketing)/          # Marketing pages (no auth required)
│   ├── page.tsx         # Home page
│   ├── pricing/         # Pricing page
│   └── features/        # Features page
├── (dashboard)/         # Protected dashboard routes
│   ├── dashboard/       # Main dashboard
│   ├── numbers/         # Phone number management
│   ├── calls/           # Call tracking and details
│   ├── flows/           # Call flow builder
│   ├── messages/        # SMS messaging
│   ├── reports/         # Reports and analytics
│   └── settings/        # Account settings
├── (auth)/              # Authentication pages
│   ├── login/           # Login page
│   └── register/        # Registration page
├── api/                 # API routes
│   ├── auth/            # NextAuth endpoints
│   ├── calls/           # Call APIs
│   ├── numbers/         # Number management APIs
│   ├── flows/           # Call flow APIs
│   ├── messages/        # Message APIs
│   └── reports/         # Report generation APIs
└── layout.tsx           # Root layout

components/
├── marketing/           # Marketing page components
├── dashboard/           # Dashboard components
└── ui/                  # Reusable UI components

lib/
├── auth.ts              # NextAuth configuration
├── types/               # TypeScript type definitions
└── utils/               # Utility functions
```

## TODO / Next Steps

This is a foundational implementation. The following features need to be completed:

1. **Database Integration**: Replace mock data with actual database queries
   - Set up database (PostgreSQL, MySQL, or MongoDB)
   - Implement user authentication with password hashing
   - Create database schemas for users, calls, numbers, flows, etc.

2. **Twilio Integration**: Connect to Twilio for actual phone number management and call handling
   - Configure Twilio API credentials
   - Implement call routing logic
   - Set up webhook handlers for incoming calls

3. **Call Recording**: Implement call recording storage and playback
   - Store recordings in cloud storage (AWS S3, etc.)
   - Implement audio player for playback

4. **Advanced Features**:
   - Dynamic Number Insertion (DNI) JavaScript implementation
   - Email notifications
   - Scheduled reports
   - White-label customization (Agency plan)

5. **Integrations**:
   - Google Ads integration
   - Microsoft Ads integration
   - Zapier webhooks
   - Google Analytics

6. **Plan Limits**: Implement plan-based feature restrictions and usage limits

## Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run lint`: Run ESLint

## License

This project is private and proprietary.

