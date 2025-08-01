'use client'

import { WagmiProvider, createConfig, http } from 'wagmi'
import { mainnet, polygon, optimism, arbitrum, sepolia } from 'wagmi/chains'
import { injected, metaMask, coinbaseWallet } from 'wagmi/connectors'
import {
    QueryClientProvider,
    QueryClient,
} from '@tanstack/react-query'
import { KeplrProvider } from './keplr-provider'

// Create wagmi config with direct connectors (no WalletConnect)
const config = createConfig({
    chains: [mainnet, polygon, optimism, arbitrum, sepolia],
    connectors: [
        injected(), // Generic injected wallet connector
        metaMask(),
        coinbaseWallet({
            appName: 'AI Wallet Chat',
        }),
    ],
    transports: {
        [mainnet.id]: http(),
        [polygon.id]: http(),
        [optimism.id]: http(),
        [arbitrum.id]: http(),
        [sepolia.id]: http(),
    },
})

const queryClient = new QueryClient()

export function WalletProviders({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <WagmiProvider config={config}>
            <QueryClientProvider client={queryClient}>
                <KeplrProvider>
                    {children}
                </KeplrProvider>
            </QueryClientProvider>
        </WagmiProvider>
    )
}