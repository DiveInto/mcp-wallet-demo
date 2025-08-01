'use client'

import { useAccount, useConnect, useDisconnect } from 'wagmi'
import { Wallet, Power, CheckCircle } from 'lucide-react'

export function SimpleConnectButton() {
    const { address, isConnected, status } = useAccount()
    const { connect, connectors, isPending } = useConnect()
    const { disconnect } = useDisconnect()

    if (isConnected && address) {
        return (
            <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-2 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-3 py-2 rounded-lg">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm font-mono">
                        {address.slice(0, 6)}...{address.slice(-4)}
                    </span>
                </div>
                <button
                    onClick={() => disconnect()}
                    className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                    title="Disconnect"
                >
                    <Power className="w-4 h-4" />
                </button>
            </div>
        )
    }

    return (
        <div className="relative">
            <button
                onClick={() => {
                    // Try MetaMask first, then fall back to generic injected
                    const metaMaskConnector = connectors.find(c => c.name === 'MetaMask')
                    const injectedConnector = connectors.find(c => c.name === 'Injected')
                    const connector = metaMaskConnector || injectedConnector

                    if (connector) {
                        connect({ connector })
                    } else {
                        alert('Please install MetaMask or another Ethereum wallet extension')
                    }
                }}
                disabled={isPending || status === 'connecting'}
                className="flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white px-4 py-2 rounded-lg transition-colors"
            >
                <Wallet className="w-4 h-4" />
                <span>
                    {isPending || status === 'connecting' ? 'Connecting...' : 'Connect Ethereum'}
                </span>
            </button>
        </div>
    )
}