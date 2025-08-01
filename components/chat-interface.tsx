'use client'

import { useState, useRef, useEffect } from 'react'
import { useChat } from 'ai/react'
import { useAccount, useBalance } from 'wagmi'
import { useKeplr } from './keplr-provider'
import { Send, Wallet, DollarSign } from 'lucide-react'
import { WalletConnectionModal } from './wallet-connection-modal'
import { SimpleConnectButton } from './simple-connect-button'

interface Message {
    id: string
    role: 'user' | 'assistant'
    content: string
    requiresWallet?: boolean
}

export function ChatInterface() {
    const [showWalletModal, setShowWalletModal] = useState(false)
    const [pendingWalletQuery, setPendingWalletQuery] = useState<string>('')
    const messagesEndRef = useRef<HTMLDivElement>(null)

    // Ethereum wallet hooks
    const { address: ethAddress, isConnected: isEthConnected } = useAccount()
    const { data: ethBalance } = useBalance({
        address: ethAddress,
    })

    // Cosmos wallet hooks
    const { isConnected: isKeplrConnected, address: cosmosAddress } = useKeplr()

    const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
        api: '/api/chat',
        onFinish: (message) => {
            // Check if the AI response suggests connecting a wallet
            if (message.content.toLowerCase().includes('connect your wallet') ||
                message.content.toLowerCase().includes('wallet connection required')) {
                setShowWalletModal(true)
            }
        },
    })

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    // Check if user query is wallet-related
    const isWalletQuery = (query: string) => {
        const walletKeywords = [
            'balance', 'wallet', 'crypto', 'ethereum', 'bitcoin', 'token',
            'send', 'transfer', 'transaction', 'eth', 'btc', 'usdc', 'atom',
            'metamask', 'keplr', 'connect', 'portfolio', 'holdings'
        ]
        return walletKeywords.some(keyword =>
            query.toLowerCase().includes(keyword)
        )
    }

    const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (isWalletQuery(input) && !isEthConnected && !isKeplrConnected) {
            setPendingWalletQuery(input)
            setShowWalletModal(true)
            return
        }

        handleSubmit(e)
    }

    const handleWalletConnected = () => {
        setShowWalletModal(false)
        if (pendingWalletQuery) {
            // Simulate form submission with the pending query
            handleSubmit({ preventDefault: () => { } } as React.FormEvent<HTMLFormElement>)
            setPendingWalletQuery('')
        }
    }

    const getWalletInfo = () => {
        const walletInfo = []

        if (isEthConnected && ethAddress) {
            walletInfo.push({
                type: 'Ethereum',
                address: ethAddress,
                balance: ethBalance?.formatted ? `${ethBalance.formatted} ${ethBalance.symbol}` : 'Loading...'
            })
        }

        if (isKeplrConnected && cosmosAddress) {
            walletInfo.push({
                type: 'Cosmos',
                address: cosmosAddress,
                balance: 'Connected'
            })
        }

        return walletInfo
    }

    return (
        <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <Wallet className="w-6 h-6 text-white" />
                        <h2 className="text-xl font-semibold text-white">AI Wallet Assistant</h2>
                    </div>
                    <div className="flex items-center space-x-4">
                        <SimpleConnectButton />
                        <button
                            onClick={() => setShowWalletModal(true)}
                            className="bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded-lg text-sm transition-colors"
                        >
                            Cosmos
                        </button>
                    </div>
                </div>

                {/* Wallet Status */}
                {(isEthConnected || isKeplrConnected) && (
                    <div className="mt-3 p-3 bg-white/10 rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                            <DollarSign className="w-4 h-4 text-white" />
                            <span className="text-white font-medium">Connected Wallets:</span>
                        </div>
                        {getWalletInfo().map((wallet, index) => (
                            <div key={index} className="text-white/90 text-sm">
                                <span className="font-medium">{wallet.type}:</span>{' '}
                                <span className="font-mono">{wallet.address?.slice(0, 6)}...{wallet.address?.slice(-4)}</span>
                                {wallet.balance && <span className="ml-2">({wallet.balance})</span>}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Chat Messages */}
            <div className="h-96 overflow-y-auto p-4 space-y-4">
                {messages.length === 0 && (
                    <div className="text-center text-gray-500 dark:text-gray-400 mt-8">
                        <Wallet className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p className="text-lg font-medium mb-2">Welcome to AI Wallet Chat!</p>
                        <p className="text-sm">
                            Ask me about your crypto wallet, check balances, or get help with blockchain operations.
                        </p>
                        <div className="mt-4 text-xs space-y-1">
                            <p>Try asking: "What's my ETH balance?"</p>
                            <p>Or: "Help me connect my wallet"</p>
                        </div>
                    </div>
                )}

                {messages.map((message) => (
                    <div
                        key={message.id}
                        className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'
                            }`}
                    >
                        <div
                            className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${message.role === 'user'
                                ? 'bg-blue-500 text-white ml-auto'
                                : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                                }`}
                        >
                            <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                        </div>
                    </div>
                ))}

                {isLoading && (
                    <div className="flex justify-start">
                        <div className="bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white max-w-xs lg:max-w-md px-4 py-2 rounded-lg">
                            <div className="flex space-x-1">
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <div className="border-t dark:border-gray-700 p-4">
                <form onSubmit={handleFormSubmit} className="flex space-x-2">
                    <input
                        value={pendingWalletQuery || input}
                        onChange={(e) => {
                            if (pendingWalletQuery) {
                                setPendingWalletQuery(e.target.value)
                            } else {
                                handleInputChange(e)
                            }
                        }}
                        placeholder="Ask about your wallet, balances, or crypto operations..."
                        className="flex-1 px-4 py-2 border dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
                    >
                        <Send className="w-4 h-4" />
                        <span>Send</span>
                    </button>
                </form>
            </div>

            {/* Wallet Connection Modal */}
            <WalletConnectionModal
                isOpen={showWalletModal}
                onClose={() => setShowWalletModal(false)}
                onConnected={handleWalletConnected}
                pendingQuery={pendingWalletQuery}
            />
        </div>
    )
}