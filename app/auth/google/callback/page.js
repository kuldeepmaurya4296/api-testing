"use client"

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Loader2, CheckCircle, XCircle } from 'lucide-react'

function GoogleCallbackContent() {
    const searchParams = useSearchParams()
    const router = useRouter()
    const [status, setStatus] = useState('processing') // processing, success, error
    const [message, setMessage] = useState('Verifying with Google...')

    useEffect(() => {
        const code = searchParams.get('code')
        const error = searchParams.get('error')

        if (error) {
            setStatus('error')
            setMessage(`Google returned an error: ${error}`)
            return
        }

        if (!code) {
            setStatus('error')
            setMessage('No authorization code received from Google.')
            return
        }

        const verifyCode = async () => {
            try {
                const res = await fetch('/api/auth/google/callback', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ code })
                })
                const data = await res.json()

                if (data.success) {
                    setStatus('success')
                    setMessage(`Welcome, ${data.user?.name || 'User'}! Redirecting...`)

                    // Store auth state (simple approach - in production use cookies/session)
                    if (typeof window !== 'undefined') {
                        sessionStorage.setItem('bird_booker_auth', JSON.stringify({
                            authenticated: true,
                            user: data.user,
                            method: 'google'
                        }))
                    }

                    setTimeout(() => {
                        router.push('/map-integration')
                    }, 1500)
                } else {
                    setStatus('error')
                    setMessage(data.error || 'Failed to verify with Google.')
                }
            } catch (e) {
                console.error(e)
                setStatus('error')
                setMessage('Network error during verification.')
            }
        }

        verifyCode()
    }, [searchParams, router])

    return (
        <div className="text-center p-8 rounded-xl border bg-card shadow-lg max-w-md w-full">
            {status === 'processing' && (
                <>
                    <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
                    <h1 className="text-xl font-bold mb-2">Authenticating...</h1>
                    <p className="text-muted-foreground">{message}</p>
                </>
            )}
            {status === 'success' && (
                <>
                    <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                    <h1 className="text-xl font-bold mb-2">Login Successful!</h1>
                    <p className="text-muted-foreground">{message}</p>
                </>
            )}
            {status === 'error' && (
                <>
                    <XCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
                    <h1 className="text-xl font-bold mb-2">Login Failed</h1>
                    <p className="text-muted-foreground mb-4">{message}</p>
                    <button
                        onClick={() => router.push('/map-integration')}
                        className="text-primary underline"
                    >
                        Try Again
                    </button>
                </>
            )}
        </div>
    )
}

export default function GoogleCallbackPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background">
            <Suspense fallback={
                <div className="text-center">
                    <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
                    <p className="mt-4 text-muted-foreground">Loading...</p>
                </div>
            }>
                <GoogleCallbackContent />
            </Suspense>
        </div>
    )
}
