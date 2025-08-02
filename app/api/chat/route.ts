import OpenAI from 'openai'

// Create an OpenRouter API client (using OpenAI SDK with custom base URL)
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY, // This is actually your OpenRouter API key
    baseURL: 'https://openrouter.ai/api/v1',
    defaultHeaders: {
        'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
        'X-Title': 'AI Wallet Chat',
    },
})

export const runtime = 'edge'

export async function POST(req: Request) {
    const { messages } = await req.json()

    // Check if the user is asking about wallet-related functionality
    const lastMessage = messages[messages.length - 1]
    const isWalletQuery = lastMessage?.content?.toLowerCase().includes('wallet') ||
        lastMessage?.content?.toLowerCase().includes('balance') ||
        lastMessage?.content?.toLowerCase().includes('crypto') ||
        lastMessage?.content?.toLowerCase().includes('ethereum') ||
        lastMessage?.content?.toLowerCase().includes('bitcoin') ||
        lastMessage?.content?.toLowerCase().includes('token')

    const systemPrompt = `You are an AI assistant specialized in helping users with cryptocurrency wallet operations and blockchain interactions. 

Key capabilities:
- Help users understand wallet connections and balances
- Explain cryptocurrency concepts and operations
- Guide users through wallet setup and security best practices
- Provide information about different blockchains (Ethereum, Cosmos, etc.)
- Assist with DeFi operations and token management

Important guidelines:
- Always prioritize security and warn about potential scams
- If a user asks about wallet balances or operations but hasn't connected a wallet, politely inform them they need to connect their wallet first
- Provide clear, beginner-friendly explanations for complex crypto concepts
- Never ask for private keys, seed phrases, or other sensitive information
- Always recommend using official wallet extensions and verified dApps
- Be helpful but cautious about financial advice

Current context: The user is in a chat interface that supports connecting Ethereum wallets (via MetaMask/WalletConnect) and Cosmos wallets (via Keplr).`

    try {
        // Ask OpenRouter for a streaming chat completion given the prompt
        const response = await openai.chat.completions.create({
            model: 'openai/gpt-4-turbo-preview', // OpenRouter model format
            stream: true,
            messages: [
                { role: 'system', content: systemPrompt },
                ...messages,
            ],
            temperature: 0.7,
            max_tokens: 1000,
        })

        // Create a data stream compatible with AI SDK's useChat hook
        const dataStream = new ReadableStream({
            async start(controller) {
                const encoder = new TextEncoder()

                try {
                    for await (const chunk of response) {
                        const content = chunk.choices[0]?.delta?.content
                        if (content) {
                            // Format as data stream that useChat expects
                            const data = `0:"${content.replace(/"/g, '\\"')}"\n`
                            controller.enqueue(encoder.encode(data))
                        }
                    }
                } catch (error) {
                    controller.error(error)
                } finally {
                    controller.close()
                }
            }
        })

        // Return with proper headers for AI SDK data streaming
        return new Response(dataStream, {
            headers: {
                'Content-Type': 'text/plain; charset=utf-8',
                'X-Vercel-AI-Data-Stream': 'v1',
                'Cache-Control': 'no-cache',
            },
        })
    } catch (error) {
        console.error('Error in chat API:', error)
        return new Response('Error processing request', { status: 500 })
    }
}