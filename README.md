# TERNAK KLIP Inventory

A simple inventory management dashboard for tracking product stock levels.

## Overview

TERNAK KLIP is a React-based inventory management system that connects to Supabase for data storage. It provides real-time visibility into product stock levels with search and filter capabilities.

## Tech Stack

- **Frontend:** React 18 + Vite + TypeScript
- **Styling:** Tailwind CSS + shadcn/ui
- **Database:** Supabase (PostgreSQL)
- **Deployment:** Vercel

## Project Structure

```
ternak-klip-inventory/
├── src/
│   ├── components/ui/     # Reusable UI components
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   └── table.tsx
│   ├── lib/
│   │   └── utils.ts      # Utility functions (cn for classes)
│   ├── App.tsx          # Main application component
│   ├── main.tsx        # Entry point
│   └── index.css       # Global styles + CSS variables
├── .env.example       # Environment variables template
├── package.json      # Dependencies
├── tailwind.config.js
├── vite.config.ts
└── tsconfig.json
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/Vkenji34/TERNAK_KLIP_INVEN.git
cd TERNAK_KLIP_INVEN

# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

### Environment Variables

Edit `.env` with your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Development

```bash
npm run dev
```

Open http://localhost:5173

### Build

```bash
npm run build
```

### Deploy to Vercel

```bash
# Connect to Vercel
vercel link

# Add environment variables
echo "https://your-project.supabase.co" | vercel env add VITE_SUPABASE_URL production --yes
echo "your-anon-key" | vercel env add VITE_SUPABASE_ANON_KEY production --yes

# Deploy
vercel --prod
```

## Features

- Dashboard with inventory statistics (Total Products, Total Stock, Low Stock alerts)
- Real-time data from Supabase database
- Search products by name
- Filter by stock status (Normal, Low, Critical)
- Status badges with color indicators
- Responsive design

## Database Schema

```sql
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  stock_count INTEGER NOT NULL DEFAULT 0,
  last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

Enable Row Level Security (RLS) policies for public read/write access.

## Development Workflow

AI assisted with development workflows - used for code suggestions, debugging, and deployment setup. Core logic and business decisions made manually.

## License

MIT

## Credits

Developed by VKenji34