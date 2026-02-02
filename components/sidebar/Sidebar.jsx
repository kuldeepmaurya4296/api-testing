"use client"

import * as React from "react"
import Link from "next/link"
import { Layers, History, Settings, Box, Plus, Map as MapIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

export function Sidebar({ className }) {
    const showToast = (feature) => {
        toast.info(`${feature} is coming soon!`, {
            description: "We are designing this feature for you.",
        })
    }

    return (
        <div className={cn("pb-12 w-64 border-r bg-card", className)}>
            <div className="space-y-4 py-4">

                <div className="px-3 py-2">
                    <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
                        Tools
                    </h2>
                    <div className="space-y-1">
                        <Link href="/map-integration" className="w-full">
                            <Button variant="ghost" size="sm" className="w-full justify-start">
                                <MapIcon className="mr-2 h-4 w-4" />
                                Map Integration
                            </Button>
                        </Link>
                    </div>
                </div>

                <div className="px-3 py-2">
                    <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
                        Collections
                    </h2>
                    <div className="space-y-1">
                        <Link href="/" className="w-full">
                            <Button variant="secondary" size="sm" className="w-full justify-start">
                                <Layers className="mr-2 h-4 w-4" />
                                My Collection
                            </Button>
                        </Link>
                        <Button variant="ghost" size="sm" className="w-full justify-start" onClick={() => showToast("Test Suite A")}>
                            <Box className="mr-2 h-4 w-4" />
                            Test Suite A
                        </Button>
                    </div>
                    <Button variant="outline" size="sm" className="w-full mt-4 border-dashed" onClick={() => showToast("New Collection")}>
                        <Plus className="mr-2 h-4 w-4" />
                        New Collection
                    </Button>
                </div>
                <div className="px-3 py-2">
                    <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
                        History
                    </h2>
                    <div className="space-y-1">
                        <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground" onClick={() => toast.info("History loaded via sidebar")}>
                            <History className="mr-2 h-4 w-4" />
                            GET /api/users
                        </Button>
                        <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground" onClick={() => toast.info("History loaded via sidebar")}>
                            <History className="mr-2 h-4 w-4" />
                            POST /auth/login
                        </Button>
                    </div>
                </div>
            </div>
            <div className="absolute bottom-4 px-4 w-64">
                <Button variant="ghost" size="sm" className="w-full justify-start" onClick={() => toast("Settings Panel", { description: "General settings configuration." })}>
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                </Button>
            </div>
        </div>
    )
}
