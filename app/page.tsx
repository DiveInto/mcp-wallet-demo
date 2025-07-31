import { ChatInterface } from '@/components/chat-interface'

export default function Home() {
    return (
        <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
            <div className="container mx-auto px-4 py-8">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                        AI Wallet Chat
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-400">
                        Chat with AI and manage your crypto wallet operations
                    </p>
                </div>
                <ChatInterface />
            </div>
        </main>
    )
}