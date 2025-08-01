# Monad Games ID

A simple web application for creating and managing Monad Games IDs using Privy authentication.

## Features

- **Authentication Flow**: Uses Privy for seamless wallet authentication
- **Username Creation**: Modal-based username creation for new users
- **Modern UI**: Built with shadcn/ui components and Tailwind CSS
- **Responsive Design**: Works on desktop and mobile devices
- **Custom Metadata API**: Backend endpoint to set user metadata via Privy REST API

## Authentication Flow

1. **Unauthenticated Users**: See a "Create Game ID" button
2. **Authentication**: Click the button to authenticate with Privy
3. **Username Setup**: If no username exists, a modal appears to create one
4. **Game ID Display**: Once authenticated and username is set, the Game ID is displayed

## Tech Stack

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: Modern UI components
- **Privy**: Web3 authentication
- **Monad Testnet**: Blockchain integration

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd monad-games-id-requester-example-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory with:
```bash
PRIVY_APP_ID=cmd8ndw90028tl20najmcmj27
PRIVY_APP_SECRET=your-privy-app-secret-here
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── App.tsx          # Main application component
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   ├── globals.css      # Global styles
│   └── api/
│       └── custom-metadata/
│           └── route.ts # API endpoint for setting custom metadata
├── components/
│   ├── ui/              # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── dialog.tsx
│   │   └── input.tsx
│   └── privy-provider.tsx # Privy provider wrapper
└── lib/
    └── utils.ts         # Utility functions
```

## Configuration

The application uses Privy for authentication with the following configuration:

- **App ID**: `cmd8ndw90028tl20najmcmj27`
- **Client ID**: `client-WY6NmTmSPVZQ6xVXVc38w3ZJ5Nm2kTR97LE5orGmgU1mR`
- **Supported Chains**: Monad Testnet
- **Wallet List**: Phantom, MetaMask, WalletConnect

## API Endpoints

### POST /api/custom-metadata

Sets custom metadata for a user via Privy REST API.

**Request Body:**
```json
{
  "username": "string",
  "userDid": "string"
}
```

**Response:**
```json
{
  "success": true,
  "data": { ... }
}
```

**Environment Variables Required:**
- `PRIVY_APP_ID`: Your Privy app ID
- `PRIVY_APP_SECRET`: Your Privy app secret

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Adding New Components

To add new shadcn/ui components:

```bash
npx shadcn@latest add <component-name>
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.
