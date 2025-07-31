'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { ChainInfo } from '@keplr-wallet/types'

interface KeplrContextType {
    isConnected: boolean
    address: string | null
    chainId: string | null
    connect: () => Promise<void>
    disconnect: () => void
    getBalance: (denom: string) => Promise<string | null>
}

const KeplrContext = createContext<KeplrContextType | undefined>(undefined)

const cosmosChains: ChainInfo[] = [
    {
        chainId: 'cosmoshub-4',
        chainName: 'Cosmos Hub',
        rpc: 'https://rpc-cosmoshub.keplr.app',
        rest: 'https://lcd-cosmoshub.keplr.app',
        bip44: { coinType: 118 },
        bech32Config: {
            bech32PrefixAccAddr: 'cosmos',
            bech32PrefixAccPub: 'cosmospub',
            bech32PrefixValAddr: 'cosmosvaloper',
            bech32PrefixValPub: 'cosmosvaloperpub',
            bech32PrefixConsAddr: 'cosmosvalcons',
            bech32PrefixConsPub: 'cosmosvalconspub',
        },
        currencies: [
            {
                coinDenom: 'ATOM',
                coinMinimalDenom: 'uatom',
                coinDecimals: 6,
            },
        ],
        feeCurrencies: [
            {
                coinDenom: 'ATOM',
                coinMinimalDenom: 'uatom',
                coinDecimals: 6,
            },
        ],
        stakeCurrency: {
            coinDenom: 'ATOM',
            coinMinimalDenom: 'uatom',
            coinDecimals: 6,
        },
    },
]

export function KeplrProvider({ children }: { children: ReactNode }) {
    const [isConnected, setIsConnected] = useState(false)
    const [address, setAddress] = useState<string | null>(null)
    const [chainId, setChainId] = useState<string | null>(null)

    const connect = async () => {
        if (!window.keplr) {
            alert('Please install Keplr extension')
            return
        }

        try {
            const chainId = 'cosmoshub-4'
            await window.keplr.enable(chainId)

            const offlineSigner = window.keplr.getOfflineSigner(chainId)
            const accounts = await offlineSigner.getAccounts()

            if (accounts.length > 0) {
                setAddress(accounts[0].address)
                setChainId(chainId)
                setIsConnected(true)
            }
        } catch (error) {
            console.error('Failed to connect to Keplr:', error)
        }
    }

    const disconnect = () => {
        setIsConnected(false)
        setAddress(null)
        setChainId(null)
    }

    const getBalance = async (denom: string): Promise<string | null> => {
        if (!address || !chainId) return null

        try {
            const chain = cosmosChains.find(c => c.chainId === chainId)
            if (!chain) return null

            const response = await fetch(
                `${chain.rest}/cosmos/bank/v1beta1/balances/${address}/${denom}`
            )
            const data = await response.json()
            return data.balance?.amount || '0'
        } catch (error) {
            console.error('Failed to get balance:', error)
            return null
        }
    }

    return (
        <KeplrContext.Provider
            value={{
                isConnected,
                address,
                chainId,
                connect,
                disconnect,
                getBalance,
            }}
        >
            {children}
        </KeplrContext.Provider>
    )
}

export function useKeplr() {
    const context = useContext(KeplrContext)
    if (context === undefined) {
        throw new Error('useKeplr must be used within a KeplrProvider')
    }
    return context
}

// Extend Window interface for Keplr
declare global {
    interface Window {
        keplr?: any
    }
}