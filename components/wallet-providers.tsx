'use client'

import '@rainbow-me/rainbowkit/styles.css'
import {
    getDefaultConfig,
    RainbowKitProvider,
    darkTheme,
    lightTheme,
} from '@rainbow-me/rainbowkit'
import { WagmiProvider } from 'wagmi'
import {
    mainnet,
    polygon,
    optimism,
    arbitrum,
    sepolia,
} from 'wagmi/chains'
import {
    QueryClientProvider,
    QueryClient,
} from '@tanstack/react-query'
import { KeplrProvider } from './keplr-provider'

const config = getDefaultConfig({
    appName: 'AI Wallet Chat',
    projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'placeholder-project-id', // Get this from https://cloud.walletconnect.com
    chains: [mainnet, polygon, optimism, arbitrum, sepolia],
    ssr: true, // If your dApp uses server side rendering (SSR)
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
                <RainbowKitProvider
                    theme={{
                        lightMode: lightTheme(),
                        darkMode: darkTheme(),
                    }}
                >
                    <KeplrProvider>
                        {children}
                    </KeplrProvider>
                </RainbowKitProvider>
            </QueryClientProvider>
        </WagmiProvider>
    )
}