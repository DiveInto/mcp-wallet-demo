import './globals.css'
import { Inter } from 'next/font/google'
import { WalletProviders } from '@/components/simple-wallet-providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
    title: 'AI Wallet Chat',
    description: 'AI chat with crypto wallet integration',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body className={inter.className}>
                <WalletProviders>
                    {children}
                </WalletProviders>
            </body>
        </html>
    )
}