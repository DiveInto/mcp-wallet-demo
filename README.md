# AI Wallet Chat

A proof-of-concept AI chat application that integrates cryptocurrency wallet connections and operations using AI SDK v5, RainbowKit, and Keplr.

## Features

- 🤖 **AI-Powered Chat**: Conversational AI assistant for crypto wallet operations
- 🦄 **Multi-Wallet Support**: 
  - Ethereum wallets via RainbowKit (MetaMask, WalletConnect, Coinbase Wallet, etc.)
  - Cosmos wallets via Keplr integration
- 💰 **Wallet Operations**: Balance checking, wallet connection management
- 🔗 **Smart Wallet Detection**: Automatically prompts wallet connection for crypto-related queries
- 🎨 **Modern UI**: Clean, responsive interface with dark mode support

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **AI**: AI SDK v5 with OpenAI GPT-4
- **Wallet Integration**: 
  - RainbowKit for Ethereum wallets
  - Custom Keplr provider for Cosmos wallets
- **Styling**: Tailwind CSS
- **State Management**: Wagmi for Ethereum, React Context for Cosmos

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- OpenAI API key
- WalletConnect Project ID (optional but recommended)

### Installation

1. Clone the repository:
\`\`\`bash
git clone <your-repo-url>
cd mcp-wallet-chat
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables:
\`\`\`bash
cp .env.example .env.local
\`\`\`

4. Edit `.env.local` and add your API keys:
\`\`\`env
OPENAI_API_KEY=your_openai_api_key_here
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id_here
\`\`\`

5. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Basic Chat
- Start chatting with the AI assistant about general topics
- The AI is specialized in cryptocurrency and wallet operations

### Wallet Connection
- Ask wallet-related questions like "What's my ETH balance?" or "Help me connect my wallet"
- The system will automatically prompt you to connect the appropriate wallet
- Support for both Ethereum (via RainbowKit) and Cosmos (via Keplr) wallets

### Supported Queries
- Balance inquiries
- Wallet connection help
- Cryptocurrency explanations
- DeFi guidance
- Security best practices

## Project Structure

\`\`\`
mcp-wallet-chat/
├── app/                    # Next.js app directory
│   ├── api/chat/          # AI chat API endpoint
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx          # Home page
├── components/            # React components
│   ├── chat-interface.tsx # Main chat UI
│   ├── wallet-providers.tsx # Wallet provider configuration
│   ├── keplr-provider.tsx # Cosmos wallet provider
│   └── wallet-connection-modal.tsx # Wallet connection UI
├── next.config.js         # Next.js configuration
├── tailwind.config.js     # Tailwind CSS configuration
└── package.json          # Dependencies and scripts
\`\`\`

## Configuration

### WalletConnect Setup
1. Visit [WalletConnect Cloud](https://cloud.walletconnect.com)
2. Create a new project
3. Copy your Project ID to `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`

### Supported Networks
- **Ethereum**: Mainnet, Polygon, Optimism, Arbitrum, Sepolia
- **Cosmos**: Cosmos Hub (ATOM)

### Adding More Chains
Edit `components/wallet-providers.tsx` to add more Ethereum-compatible chains or `components/keplr-provider.tsx` for more Cosmos chains.

## Security Considerations

- Never store private keys or seed phrases
- Always use official wallet extensions
- Validate all user inputs
- Use secure RPC endpoints
- Implement proper error handling

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Disclaimer

This is a proof-of-concept application. Always exercise caution when dealing with cryptocurrency wallets and never share your private keys or seed phrases.