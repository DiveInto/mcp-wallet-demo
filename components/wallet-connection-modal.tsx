'use client'

import { useState } from 'react'
import { useAccount } from 'wagmi'
import { useKeplr } from './keplr-provider'
import { X, Wallet, ExternalLink } from 'lucide-react'
import { SimpleConnectButton } from './simple-connect-button'

interface WalletConnectionModalProps {
    isOpen: boolean
    onClose: () => void
    onConnected: () => void
    pendingQuery: string
}

export function WalletConnectionModal({
    isOpen,
    onClose,
    onConnected,
    pendingQuery
}: WalletConnectionModalProps) {
    const [selectedWallet, setSelectedWallet] = useState<'ethereum' | 'cosmos' | null>(null)
    const { isConnected: isEthConnected } = useAccount()
    const { isConnected: isKeplrConnected, connect: connectKeplr } = useKeplr()

    if (!isOpen) return null

    const handleEthereumConnect = () => {
        setSelectedWallet('ethereum')
    }

    const handleCosmosConnect = async () => {
        setSelectedWallet('cosmos')
        try {
            await connectKeplr()
            onConnected()
        } catch (error) {
            console.error('Failed to connect Keplr:', error)
        }
    }

    const handleClose = () => {
        setSelectedWallet(null)
        onClose()
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-md w-full mx-4 relative">
                <button
                    onClick={handleClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="text-center mb-6">
                    <Wallet className="w-12 h-12 mx-auto mb-4 text-blue-500" />
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                        Connect Your Wallet
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                        To process your request: "{pendingQuery}", please connect a wallet first.
                    </p>
                </div>

                <div className="space-y-4">
                    {/* Ethereum Wallets */}
                    <div className="border dark:border-gray-600 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                            <div>
                                <h4 className="font-medium text-gray-900 dark:text-white">Ethereum</h4>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    MetaMask, WalletConnect, Coinbase Wallet
                                </p>
                            </div>
                            {isEthConnected && (
                                <span className="text-green-500 text-sm font-medium">Connected</span>
                            )}
                        </div>

                        {selectedWallet === 'ethereum' || isEthConnected ? (
                            <div className="flex justify-center">
                                <SimpleConnectButton />
                            </div>
                        ) : (
                            <button
                                onClick={handleEthereumConnect}
                                className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition-colors"
                            >
                                Connect Ethereum Wallet
                            </button>
                        )}
                    </div>

                    {/* Cosmos Wallets */}
                    <div className="border dark:border-gray-600 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                            <div>
                                <h4 className="font-medium text-gray-900 dark:text-white">Cosmos</h4>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Keplr Wallet for ATOM and other Cosmos chains
                                </p>
                            </div>
                            {isKeplrConnected && (
                                <span className="text-green-500 text-sm font-medium">Connected</span>
                            )}
                        </div>

                        <button
                            onClick={handleCosmosConnect}
                            disabled={isKeplrConnected}
                            className="w-full bg-purple-500 hover:bg-purple-600 disabled:bg-gray-400 text-white py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
                        >
                            <span>{isKeplrConnected ? 'Connected' : 'Connect Keplr Wallet'}</span>
                            {!isKeplrConnected && <ExternalLink className="w-4 h-4" />}
                        </button>
                    </div>
                </div>

                <div className="mt-6 text-center">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                        Your wallet information is only used to provide balance and transaction data.
                        We never store your private keys or personal information.
                    </p>
                </div>

                {(isEthConnected || isKeplrConnected) && (
                    <div className="mt-4 text-center">
                        <button
                            onClick={onConnected}
                            className="bg-green-500 hover:bg-green-600 text-white py-2 px-6 rounded-lg transition-colors"
                        >
                            Continue with Connected Wallet
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}