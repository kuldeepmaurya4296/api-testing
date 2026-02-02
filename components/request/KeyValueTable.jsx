"use client"

import * as React from "react"
import { Trash2, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

export function KeyValueTable({ items, onChange }) {
    // items: [{ key: "", value: "", enabled: true }]

    const handleChange = (index, field, value) => {
        const newItems = [...items]
        newItems[index][field] = value

        // Auto-add new row if editing the last row
        if (index === items.length - 1 && (newItems[index].key || newItems[index].value)) {
            newItems.push({ key: "", value: "", enabled: true })
        }

        onChange(newItems)
    }

    const handleDelete = (index) => {
        if (items.length <= 1) return // Keep at least one row
        const newItems = items.filter((_, i) => i !== index)
        onChange(newItems)
    }

    return (
        <div className="w-full border rounded-md">
            <div className="flex bg-muted/50 text-xs font-semibold p-2 border-b">
                <div className="w-8"></div>
                <div className="flex-1 px-2">Key</div>
                <div className="flex-1 px-2">Value</div>
                <div className="w-8"></div>
            </div>
            <div>
                {items.map((item, index) => (
                    <div key={index} className="flex items-center p-1 border-b last:border-0 group">
                        <div className="w-8 flex justify-center">
                            <input
                                type="checkbox"
                                checked={item.enabled}
                                onChange={(e) => handleChange(index, "enabled", e.target.checked)}
                                className="accent-primary"
                            />
                        </div>
                        <div className="flex-1 px-1">
                            <Input
                                placeholder="Key"
                                value={item.key}
                                onChange={(e) => handleChange(index, "key", e.target.value)}
                                className="h-8 border-transparent focus-visible:border-input focus-visible:ring-0 px-2"
                            />
                        </div>
                        <div className="flex-1 px-1">
                            <Input
                                placeholder="Value"
                                value={item.value}
                                onChange={(e) => handleChange(index, "value", e.target.value)}
                                className="h-8 border-transparent focus-visible:border-input focus-visible:ring-0 px-2"
                            />
                        </div>
                        <div className="w-8 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            {items.length > 1 && (
                                <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-destructive" onClick={() => handleDelete(index)}>
                                    <Trash2 className="h-3 w-3" />
                                </Button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
