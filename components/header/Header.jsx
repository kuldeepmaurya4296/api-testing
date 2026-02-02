"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ModeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

export function Header() {
    const [logoError, setLogoError] = useState(false)

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex h-14 items-center px-4">
                <div className="mr-4 flex items-center space-x-2">
                    <Link href="/" className="flex items-center space-x-2">
                        <div className="relative h-8 w-8 overflow-hidden rounded-md flex items-center justify-center bg-primary/10">
                            {logoError ? (
                                <span className="font-bold text-lg text-primary">M</span>
                            ) : (
                                <Image
                                    src="/pushpako2.png"
                                    alt="NextAPI Logo"
                                    fill
                                    className="object-cover"
                                    onError={() => setLogoError(true)}
                                />
                            )}
                        </div>
                        <span className="font-bold hidden sm:inline-block">
                            NextAPI
                        </span>
                    </Link>
                </div>
                <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
                    <div className="w-full flex-1 md:w-auto md:flex-none">
                        {/* Workspace Selector could go here */}
                    </div>
                    <nav className="flex items-center space-x-1">
                        <Link href="/docs">
                            <Button variant="ghost" size="sm">Docs</Button>
                        </Link>
                        <Button variant="ghost" size="sm" onClick={() => toast.info("Support", { description: "Contact support@example.com" })}>Support</Button>
                        <ModeToggle />
                    </nav>
                </div>
            </div>
        </header>
    )
}
