"use client"

import * as React from "react"
import { Play, Save, Loader2, Copy } from "lucide-react"
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { KeyValueTable } from "@/components/request/KeyValueTable"
import { executeRequest } from "@/lib/api-runner"
import { toast } from "sonner"

export function RequestPanel() {
    const [method, setMethod] = React.useState("GET")
    const [url, setUrl] = React.useState("")
    const [queryParams, setQueryParams] = React.useState([{ key: "", value: "", enabled: true }])
    const [headers, setHeaders] = React.useState([{ key: "", value: "", enabled: true }])
    const [authToken, setAuthToken] = React.useState("")
    const [authType, setAuthType] = React.useState("none")
    const [bodyContent, setBodyContent] = React.useState("")
    const [response, setResponse] = React.useState(null)
    const [isLoading, setIsLoading] = React.useState(false)

    const handleSend = async () => {
        if (!url) {
            toast.error("URL is required")
            return
        }
        setIsLoading(true)

        // Convert array to object for params/headers
        const paramsIter = queryParams.reduce((acc, curr) => {
            if (curr.enabled && curr.key) acc[curr.key] = curr.value
            return acc
        }, {})

        let headersIter = headers.reduce((acc, curr) => {
            if (curr.enabled && curr.key) acc[curr.key] = curr.value
            return acc
        }, {})

        // Inject Auth Token
        if (authType === "bearer" && authToken) {
            headersIter["Authorization"] = `Bearer ${authToken}`
        }

        let parsedBody = null
        if (bodyContent && (method === "POST" || method === "PUT" || method === "PATCH")) {
            try {
                parsedBody = JSON.parse(bodyContent)
            } catch (e) {
                toast.error("Invalid JSON Body")
                setIsLoading(false)
                return
            }
        }

        const res = await executeRequest({
            url,
            method,
            params: paramsIter,
            headers: headersIter,
            body: parsedBody
        })

        setResponse(res)
        setIsLoading(false)
    }

    const handleSave = () => {
        toast.success("Request Saved (Simulation)", {
            description: "This feature will persist requests in future updates."
        })
    }

    return (
        <div className="h-full flex flex-col">
            {/* Top Bar: Method, URL, Send */}
            <div className="p-4 border-b flex gap-2 items-center bg-background z-10">
                <Select value={method} onValueChange={setMethod}>
                    <SelectTrigger className="w-[120px] font-bold">
                        <SelectValue placeholder="Method" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="GET" className="text-green-500 font-bold">GET</SelectItem>
                        <SelectItem value="POST" className="text-yellow-500 font-bold">POST</SelectItem>
                        <SelectItem value="PUT" className="text-blue-500 font-bold">PUT</SelectItem>
                        <SelectItem value="DELETE" className="text-red-500 font-bold">DELETE</SelectItem>
                        <SelectItem value="PATCH" className="text-purple-500 font-bold">PATCH</SelectItem>
                    </SelectContent>
                </Select>

                <Input
                    className="flex-1 font-mono text-sm"
                    placeholder="Enter request URL"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                />

                <Button onClick={handleSend} disabled={isLoading} className="bg-primary hover:bg-primary/90 w-24">
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Play className="mr-2 h-4 w-4 fill-current" />}
                    {isLoading ? "Wait" : "Send"}
                </Button>
                <Button variant="secondary" size="icon" onClick={handleSave}>
                    <Save className="h-4 w-4" />
                </Button>
            </div>

            {/* Main Content: Split Pane */}
            <div className="flex-1 overflow-hidden relative">
                <PanelGroup direction="horizontal">

                    {/* Left Panel: Request Details */}
                    <Panel defaultSize={50} minSize={30} className="flex flex-col">
                        <Tabs defaultValue="params" className="flex-1 flex flex-col">
                            <div className="px-4 border-b bg-background">
                                <TabsList className="w-full justify-start bg-transparent p-0 h-10">
                                    <TabsTrigger value="params" className="data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-full px-4">Params</TabsTrigger>
                                    <TabsTrigger value="auth" className="data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-full px-4">Authorization</TabsTrigger>
                                    <TabsTrigger value="headers" className="data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-full px-4">Headers</TabsTrigger>
                                    <TabsTrigger value="body" className="data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-full px-4">Body</TabsTrigger>
                                </TabsList>
                            </div>

                            <div className="flex-1 overflow-auto p-4 bg-background">
                                <TabsContent value="params" className="m-0 h-full">
                                    <h3 className="text-sm font-medium mb-2 text-muted-foreground">Query Parameters</h3>
                                    <KeyValueTable items={queryParams} onChange={setQueryParams} />
                                </TabsContent>

                                <TabsContent value="auth" className="m-0 h-full">
                                    <h3 className="text-sm font-medium mb-4 text-muted-foreground">Authorization</h3>
                                    <div className="space-y-4 max-w-sm">
                                        <div className="space-y-2">
                                            <label className="text-xs font-medium">Auth Type</label>
                                            <Select value={authType} onValueChange={setAuthType}>
                                                <SelectTrigger>
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="none">None</SelectItem>
                                                    <SelectItem value="bearer">Bearer Token</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        {authType === "bearer" && (
                                            <div className="space-y-2">
                                                <label className="text-xs font-medium">Token</label>
                                                <Input
                                                    placeholder="ey..."
                                                    value={authToken}
                                                    onChange={(e) => setAuthToken(e.target.value)}
                                                    type="password"
                                                />
                                            </div>
                                        )}
                                    </div>
                                </TabsContent>

                                <TabsContent value="headers" className="m-0 h-full">
                                    <h3 className="text-sm font-medium mb-2 text-muted-foreground">Request Headers</h3>
                                    <KeyValueTable items={headers} onChange={setHeaders} />
                                </TabsContent>

                                <TabsContent value="body" className="m-0 h-full flex flex-col h-full pb-4">
                                    <h3 className="text-sm font-medium mb-2 text-muted-foreground">JSON Body</h3>
                                    <Textarea
                                        className="flex-1 font-mono text-sm resize-none"
                                        placeholder='{ "key": "value" }'
                                        value={bodyContent}
                                        onChange={(e) => setBodyContent(e.target.value)}
                                    />
                                    <div className="text-xs text-muted-foreground mt-2">
                                        Only JSON body is currently supported.
                                    </div>
                                </TabsContent>
                            </div>
                        </Tabs>
                    </Panel>

                    <PanelResizeHandle className="w-1 bg-border hover:bg-primary transition-colors cursor-col-resize z-50" />

                    {/* Right Panel: Response */}
                    <Panel defaultSize={50} minSize={30} className="flex flex-col">
                        <div className="h-full flex flex-col bg-muted/10">
                            {response ? (
                                <>
                                    <div className="p-2 border-b text-xs font-mono flex items-center justify-between text-muted-foreground px-4 h-10 bg-background">
                                        <span className="font-semibold">Response</span>
                                        <div className="flex gap-4">
                                            <span>Status: <span className={response.status >= 200 && response.status < 300 ? "text-green-500" : "text-red-500"}>{response.status} {response.statusText}</span></span>
                                            <span>Time: <span className="text-green-500">{response.duration}ms</span></span>
                                            <span>Size: <span className="text-green-500">{response.size} B</span></span>
                                        </div>
                                    </div>
                                    <div className="flex-1 p-4 overflow-auto font-mono text-xs bg-card relative group">
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                                            onClick={() => {
                                                navigator.clipboard.writeText(JSON.stringify(response.data, null, 2))
                                                toast.success("Copied to clipboard")
                                            }}
                                        >
                                            <Copy className="h-3 w-3" />
                                        </Button>
                                        <pre>{JSON.stringify(response.data, null, 2)}</pre>
                                    </div>
                                </>
                            ) : (
                                <div className="flex-1 flex items-center justify-center text-muted-foreground">
                                    Enter a URL and click Send to see the response
                                </div>
                            )}
                        </div>
                    </Panel>

                </PanelGroup>
            </div>
        </div>
    )
}
