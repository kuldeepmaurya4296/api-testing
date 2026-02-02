"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function DocsPage() {
    return (
        <div className="container mx-auto p-6 max-w-5xl">
            <div className="mb-10 text-center">
                <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                    The Ultimate API Testing Guide
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    From zero to hero: A beginner, step-by-step guide to mastering API testing with NextAPI.
                </p>
            </div>

            <div className="grid gap-8">

                {/* 1. Introduction */}
                <section className="bg-card border rounded-xl p-8 shadow-sm">
                    <h2 className="text-3xl font-bold mb-4">1. What is API Testing?</h2>
                    <div className="prose dark:prose-invert max-w-none text-muted-foreground">
                        <p>
                            Imagine a waiter in a restaurant. You (the client) give an order to the waiter (the API),
                            and the waiter takes it to the kitchen (the server) and brings back your food (the response).
                        </p>
                        <p className="mt-2">
                            <strong>API Testing</strong> is simply checking if the waiter gets the order right,
                            if the kitchen cooks it correctly, and if the food arrives on time.
                            In technical terms, we send <strong>Requests</strong> and check the <strong>Responses</strong>.
                        </p>
                    </div>
                </section>

                {/* 2. HTTP Methods Explained */}
                <section className="bg-card border rounded-xl p-8 shadow-sm">
                    <h2 className="text-3xl font-bold mb-6">2. Understanding HTTP Methods</h2>
                    <p className="mb-6 text-muted-foreground">
                        Every API request starts with a "Method". Think of this as the "Action" you want to perform.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div className="p-4 rounded-lg border bg-background/50">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="bg-green-500/10 text-green-500 px-2 py-1 rounded text-xs font-bold ring-1 ring-green-500/20">GET</span>
                                <span className="font-semibold">Retrieve Data</span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                <strong>Use Case:</strong> "Show me a list of users" or "Get details of product #123".
                            </p>
                            <p className="text-sm mt-2 text-muted-foreground italic">
                                <strong>Analogy:</strong> Reading a menu. You don't change anything, you just look.
                            </p>
                        </div>

                        <div className="p-4 rounded-lg border bg-background/50">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="bg-yellow-500/10 text-yellow-500 px-2 py-1 rounded text-xs font-bold ring-1 ring-yellow-500/20">POST</span>
                                <span className="font-semibold">Create Data</span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                <strong>Use Case:</strong> "Register a new user" or "Upload a photo".
                            </p>
                            <p className="text-sm mt-2 text-muted-foreground italic">
                                <strong>Analogy:</strong> Placing a new order. You are creating something new in the system.
                            </p>
                        </div>

                        <div className="p-4 rounded-lg border bg-background/50">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="bg-blue-500/10 text-blue-500 px-2 py-1 rounded text-xs font-bold ring-1 ring-blue-500/20">PUT</span>
                                <span className="font-semibold">Update Fully</span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                <strong>Use Case:</strong> "Update my entire profile" (Name, Email, Phone).
                            </p>
                            <p className="text-sm mt-2 text-muted-foreground italic">
                                <strong>Analogy:</strong> Replacing an old dish with a completely new version.
                            </p>
                        </div>

                        <div className="p-4 rounded-lg border bg-background/50">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="bg-purple-500/10 text-purple-500 px-2 py-1 rounded text-xs font-bold ring-1 ring-purple-500/20">PATCH</span>
                                <span className="font-semibold">Update Partially</span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                <strong>Use Case:</strong> "Just change my password" or "Update email only".
                            </p>
                            <p className="text-sm mt-2 text-muted-foreground italic">
                                <strong>Analogy:</strong> Adding extra salt to a dish. You only change one small thing.
                            </p>
                        </div>

                        <div className="p-4 rounded-lg border bg-background/50">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="bg-red-500/10 text-red-500 px-2 py-1 rounded text-xs font-bold ring-1 ring-red-500/20">DELETE</span>
                                <span className="font-semibold">Remove Data</span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                <strong>Use Case:</strong> "Delete my account" or "Remove item from cart".
                            </p>
                            <p className="text-sm mt-2 text-muted-foreground italic">
                                <strong>Analogy:</strong> Throwing the receipt in the trash. It's gone.
                            </p>
                        </div>
                    </div>
                </section>

                {/* 3. Step-by-Step Guides */}
                <section className="bg-card border rounded-xl p-8 shadow-sm">
                    <h2 className="text-3xl font-bold mb-6">3. Step-by-Step Testing Guide</h2>

                    <Tabs defaultValue="get" className="w-full">
                        <TabsList className="mb-4">
                            <TabsTrigger value="get">How to Test GET</TabsTrigger>
                            <TabsTrigger value="post">How to Test POST</TabsTrigger>
                            <TabsTrigger value="params">Key-Value Pairs</TabsTrigger>
                            <TabsTrigger value="auth">Authorization</TabsTrigger>
                        </TabsList>

                        <TabsContent value="get" className="space-y-4">
                            <div className="p-4 bg-muted/30 rounded-lg border">
                                <h3 className="text-lg font-semibold mb-2">Testing a GET Request</h3>
                                <ol className="list-decimal pl-5 space-y-2 text-sm text-muted-foreground">
                                    <li><strong>Find your URL:</strong> You need an endpoint (e.g., <code>https://jsonplaceholder.typicode.com/posts/1</code>).</li>
                                    <li><strong>Select Method:</strong> In NextAPI, choose <code>GET</code> from the dropdown on the left.</li>
                                    <li><strong>Enter URL:</strong> Paste the link into the URL bar.</li>
                                    <li><strong>Click Send:</strong> Press the big blue play button.</li>
                                    <li><strong>Check Response:</strong> Look at the right panel.
                                        <ul className="list-disc pl-5 mt-1">
                                            <li>If Status is <span className="text-green-500">200 OK</span>, it worked!</li>
                                            <li>The snippet in the black box is the data you requested.</li>
                                        </ul>
                                    </li>
                                </ol>
                            </div>
                        </TabsContent>

                        <TabsContent value="post" className="space-y-4">
                            <div className="p-4 bg-muted/30 rounded-lg border">
                                <h3 className="text-lg font-semibold mb-2">Testing a POST Request</h3>
                                <ol className="list-decimal pl-5 space-y-2 text-sm text-muted-foreground">
                                    <li><strong>Select Method:</strong> Choose <code>POST</code> from the dropdown.</li>
                                    <li><strong>Enter URL:</strong> E.g., <code>https://reqres.in/api/users</code>.</li>
                                    <li><strong>Prepare Body:</strong>
                                        <ul className="list-disc pl-5 mt-1">
                                            <li>Click the <strong>Body</strong> tab in the bottom section.</li>
                                            <li>Enter JSON data (data you want to send).</li>
                                            <li>Example: <code>{`{ "name": "Neo", "job": "The One" }`}</code></li>
                                        </ul>
                                    </li>
                                    <li><strong>Click Send:</strong> Press the button.</li>
                                    <li><strong>Check Response:</strong>
                                        You should often see <span className="text-green-500">201 Created</span>. The response usually contains the ID of the new item.
                                    </li>
                                </ol>
                            </div>
                        </TabsContent>

                        <TabsContent value="params" className="space-y-4">
                            <div className="p-4 bg-muted/30 rounded-lg border">
                                <h3 className="text-lg font-semibold mb-2">Using Query Params & Headers (Key-Value Pairs)</h3>
                                <p className="text-sm mb-4">In API testing, we often use "Key-Value" tables. This works just like a dictionary.</p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="border p-4 rounded bg-background">
                                        <h4 className="font-bold text-sm mb-2">Query Params (URL Variables)</h4>
                                        <p className="text-xs text-muted-foreground mb-2">Used to filter or sort data.</p>
                                        <ul className="list-disc pl-5 text-xs space-y-1">
                                            <li><strong>Key:</strong> <code>page</code></li>
                                            <li><strong>Value:</strong> <code>2</code></li>
                                            <li><strong>Result:</strong> URL becomes <code>.../api/users?page=2</code></li>
                                        </ul>
                                    </div>
                                    <div className="border p-4 rounded bg-background">
                                        <h4 className="font-bold text-sm mb-2">Headers (Meta Information)</h4>
                                        <p className="text-xs text-muted-foreground mb-2">Hidden info sent to the server (like language or type).</p>
                                        <ul className="list-disc pl-5 text-xs space-y-1">
                                            <li><strong>Key:</strong> <code>Content-Type</code></li>
                                            <li><strong>Value:</strong> <code>application/json</code></li>
                                            <li><strong>Result:</strong> Tells server "I am sending JSON data".</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </TabsContent>

                        <TabsContent value="auth" className="space-y-4">
                            <div className="p-4 bg-muted/30 rounded-lg border">
                                <h3 className="text-lg font-semibold mb-2">Authorization (The VIP Pass)</h3>
                                <p className="text-sm text-muted-foreground mb-4">
                                    Many APIs are private. They need to know who you are. This is "Authorization".
                                </p>
                                <div className="space-y-2 text-sm">
                                    <p><strong>Common Method: Bearer Token</strong></p>
                                    <ol className="list-decimal pl-5 space-y-1 text-muted-foreground">
                                        <li>Click the <strong>Authorization</strong> tab.</li>
                                        <li>Select <strong>Bearer Token</strong> from the dropdown.</li>
                                        <li>Paste your secret token (usually a long string like <code>eyJh...</code>).</li>
                                        <li>NextAPI will automatically put this in the "Header" for you.</li>
                                    </ol>
                                </div>
                            </div>
                        </TabsContent>

                    </Tabs>
                </section>

                {/* 4. Checklist */}
                <section className="bg-card border rounded-xl p-8 shadow-sm">
                    <h2 className="text-3xl font-bold mb-6">4. Checklist: From Zero to Complete</h2>
                    <div className="grid gap-2">
                        <div className="flex items-center gap-4 p-3 border rounded-lg bg-background/50">
                            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">1</div>
                            <div>
                                <h4 className="font-semibold">Get the Endpoint</h4>
                                <p className="text-sm text-muted-foreground">You need the URL documentation from your backend developer.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-3 border rounded-lg bg-background/50">
                            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">2</div>
                            <div>
                                <h4 className="font-semibold">Check Content-Type</h4>
                                <p className="text-sm text-muted-foreground">Are you sending JSON? Make sure headers are set (NextAPI does this often automatically).</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-3 border rounded-lg bg-background/50">
                            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">3</div>
                            <div>
                                <h4 className="font-semibold">Verify Auth</h4>
                                <p className="text-sm text-muted-foreground">If the API is protected, ensure you have a valid, unexpired token.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-3 border rounded-lg bg-background/50">
                            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">4</div>
                            <div>
                                <h4 className="font-semibold">Validate Response</h4>
                                <p className="text-sm text-muted-foreground">Don't just look for "200 OK". Check the JSON body. Is the data correct?</p>
                            </div>
                        </div>
                    </div>
                </section>

            </div>
        </div>
    )
}
