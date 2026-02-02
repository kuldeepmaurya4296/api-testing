const axios = require('axios');

async function testProxy() {
    const BASE_URL = 'http://localhost:3005/api/proxy';

    // Check if server is up
    try {
        console.log("Checking server health...");
        // Usually Next.js app has a root page.
        await axios.get('http://localhost:3005', { timeout: 2000 });
        console.log("Server is reachable.");
    } catch (e) {
        console.log("Server check failed. Is it running? Port might be different or not started yet.");
        console.log("Error:", e.code || e.message);
        // proceed anyway to see specific error
    }

    console.log(`\nTesting API Proxy at ${BASE_URL}`);

    // Test 1: GET
    try {
        console.log("\n1. Testing GET Request...");
        const getRes = await axios.post(BASE_URL, {
            url: "https://jsonplaceholder.typicode.com/posts/1",
            method: "GET"
        });

        console.log("Response Status:", getRes.data.status);
        if (getRes.data.status === 200 && getRes.data.data.id === 1) {
            console.log("✅ GET Success: Retrieved Post 1");
            console.log("   Time:", getRes.data.duration + "ms");
        } else {
            console.log("❌ GET Failed:", JSON.stringify(getRes.data, null, 2));
        }
    } catch (e) {
        console.log("❌ GET Execution Failed");
        if (e.response) {
            console.log("Status:", e.response.status);
            console.log("Data:", e.response.data);
        } else {
            console.log("Error:", e.message);
            console.log("Code:", e.code);
        }
    }

    // Test 2: POST
    try {
        console.log("\n2. Testing POST Request...");
        const postRes = await axios.post(BASE_URL, {
            url: "https://jsonplaceholder.typicode.com/posts",
            method: "POST",
            body: { title: "foo", body: "bar", userId: 1 },
            headers: { "Content-Type": "application/json" }
        });

        console.log("Response Status:", postRes.data.status);
        if (postRes.data.status === 201) {
            console.log("✅ POST Success: Created Post");
            console.log("   New ID:", postRes.data.data.id);
        } else {
            console.log("❌ POST Failed:", JSON.stringify(postRes.data, null, 2));
        }
    } catch (e) {
        console.log("❌ POST Execution Failed:", e.message);
    }
}

testProxy();
