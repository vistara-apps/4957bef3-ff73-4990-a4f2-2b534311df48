# HealthNav - Healthcare Navigation Base Mini App

Find, Understand, and Book Your Healthcare Seamlessly On-Chain.

## Features

- **Provider Search**: Find in-network healthcare providers by location, specialty, and insurance network with real-time filtering
- **Cost Estimator**: Get personalized cost estimates for medical procedures using AI-powered analysis
- **Appointment Booking**: Complete appointment scheduling system with provider selection and time slot booking
- **Insurance Benefits Explainer**: AI-powered translation of complex insurance terms into simple explanations
- **Dashboard Analytics**: Track your healthcare usage with personalized statistics and insights
- **Web3 Integration**: Built as a Base Mini App with wallet connectivity and on-chain features

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (via OnchainKit & MiniKit)
- **Styling**: Tailwind CSS with custom design system
- **AI**: OpenAI API for cost estimation and benefits explanation
- **TypeScript**: Full type safety throughout the application

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   Copy the example environment file and fill in your values:
   ```bash
   cp .env.local.example .env.local
   ```
   
   Required environment variables:
   ```
   NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_onchainkit_api_key
   OPENROUTER_API_KEY=your_openrouter_api_key
   # or
   OPENAI_API_KEY=your_openai_api_key
   ```
   
   Optional (for full functionality):
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
   NEXT_PUBLIC_PRIVY_APP_ID=your_privy_app_id
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Dashboard page
│   ├── providers/         # Provider search page
│   ├── appointments/      # Appointment booking page
│   ├── insurance/         # Insurance benefits explainer
│   ├── cost-estimate/     # Cost estimator page
│   └── api/               # API routes
│       ├── providers/     # Provider search API
│       ├── appointments/  # Appointment booking API
│       ├── insurance/     # Insurance explanation API
│       └── openai/        # Cost estimation API
├── components/            # React components
│   ├── ui/                # Reusable UI components
│   │   ├── Button.tsx     # Button component
│   │   ├── Card.tsx       # Card component
│   │   ├── Input.tsx      # Input component
│   │   ├── Select.tsx     # Select component
│   │   ├── LoadingSpinner.tsx # Loading spinner
│   │   └── ErrorBoundary.tsx  # Error boundary
│   ├── layout/            # Layout components
│   │   └── AppShell.tsx   # Main app shell
│   └── features/          # Feature-specific components
│       ├── Dashboard.tsx  # Main dashboard
│       ├── ProviderSearch.tsx # Provider search
│       ├── AppointmentBooking.tsx # Appointment booking
│       ├── InsuranceExplainer.tsx # Insurance explainer
│       └── CostEstimator.tsx # Cost estimator
├── lib/                   # Utilities and types
│   ├── types.ts           # TypeScript type definitions
│   ├── utils.ts           # Utility functions
│   └── constants.ts       # App constants
└── public/                # Static assets
```

## Design System

The app uses a healthcare-focused design system with:

- **Colors**: Blue/cyan primary palette with accent orange
- **Typography**: Clean, readable font hierarchy
- **Components**: Glass morphism effects with subtle shadows
- **Layout**: Mobile-first responsive design
- **Animation**: Smooth transitions and micro-interactions

## Base Mini App Integration

This app is built as a Base Mini App with:

- **MiniKitProvider**: Handles wallet connection and Base chain integration
- **OnchainKit Components**: Identity and wallet components
- **Frame Actions**: Shareable healthcare actions in Farcaster
- **Web3 Native**: Built for on-chain healthcare interactions

## API Integration

- **OpenAI/OpenRouter**: Powers the cost estimator and benefits explainer
- **Supabase**: Backend for user data and provider information (planned)
- **Healthcare APIs**: Integration with provider databases (planned)

## Development

### Key Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Environment Setup

The app requires:
- OnchainKit API key for Base integration
- OpenAI or OpenRouter API key for AI features
- Node.js 18+ and npm

### Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Deployment

The app is optimized for deployment on:
- **Vercel** (recommended for Next.js apps)
- **Netlify**
- **Railway**
- Any platform supporting Next.js 15

## License

MIT License - see LICENSE file for details.

## Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Join our community discussions

---

Built with ❤️ for the Base ecosystem and healthcare accessibility.
