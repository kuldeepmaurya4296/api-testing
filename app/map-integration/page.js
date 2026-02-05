"use client"

import dynamic from 'next/dynamic'
import { useState, useMemo, useEffect } from 'react'
import { Loader2, Navigation, Train, Clock, MapPin, IndianRupee, MessageCircle, LocateFixed, Phone, Lock, Chrome, User, LogOut } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Combobox } from '@/components/ui/combobox'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"

// Dynamically import Map component with no SSR
const Map = dynamic(() => import('@/components/map/Map'), {
    ssr: false,
    loading: () => (
        <div className="h-full w-full flex items-center justify-center bg-muted rounded-lg">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-2">Loading Map...</span>
        </div>
    )
})

// === REAL CITY COORDINATES ===
const CITIES = [
    { name: "Indore", lat: 22.7196, lng: 75.8577 },
    { name: "Bhopal", lat: 23.2599, lng: 77.4126 },
    { name: "Ujjain", lat: 23.1765, lng: 75.7811 },
    { name: "Dewas", lat: 22.9676, lng: 76.0534 },
    { name: "Betul", lat: 21.9023, lng: 77.9068 },
    { name: "Burhanpur", lat: 21.3194, lng: 76.2163 },
    { name: "Gwalior", lat: 26.2183, lng: 78.1828 },
    { name: "Jabalpur", lat: 23.1815, lng: 79.9864 },
    { name: "Nagpur", lat: 21.1458, lng: 79.0882 },
    { name: "Sagar", lat: 23.8388, lng: 78.7378 },
    { name: "Ratlam", lat: 23.3315, lng: 75.0367 },
    { name: "Satna", lat: 24.6005, lng: 80.8322 },
    { name: "Rewa", lat: 24.5362, lng: 81.3037 },
    { name: "Khandwa", lat: 21.8315, lng: 76.3664 },
    { name: "Vidisha", lat: 23.5251, lng: 77.8081 },
    { name: "Hoshangabad", lat: 22.7482, lng: 77.7289 },
    { name: "Itarsi", lat: 22.6111, lng: 77.7618 },
    { name: "Sehore", lat: 23.2030, lng: 77.0844 },
    { name: "Chhindwara", lat: 22.0574, lng: 78.9382 },
]

const USER_LOC = { lat: 23.2599, lng: 77.4126 }

function generateClusteredBirds(countPerCity = 3) {
    const birds = []
    CITIES.forEach((city) => {
        for (let i = 0; i < countPerCity; i++) {
            const latOffset = (Math.random() - 0.5) * 0.15;
            const lngOffset = (Math.random() - 0.5) * 0.15;
            birds.push({
                id: `station-${city.name}-${i}`,
                name: `${city.name} - Bird Station ${i + 1}`,
                lat: city.lat + latOffset,
                lng: city.lng + lngOffset,
                city: city.name
            })
        }
    })
    return birds
}

function getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c;
    return d;
}

function deg2rad(deg) {
    return deg * (Math.PI / 180)
}

export default function MapIntegrationPage() {
    const [lat, setLat] = useState(USER_LOC.lat)
    const [lng, setLng] = useState(USER_LOC.lng)
    const [zoom, setZoom] = useState(6)

    const [fromStationId, setFromStationId] = useState("")
    const [toStationId, setToStationId] = useState("")
    const [bookingDetails, setBookingDetails] = useState(null)

    const [allStations, setAllStations] = useState([])
    const [stationOptions, setStationOptions] = useState([])
    const [markers, setMarkers] = useState([])
    const [route, setRoute] = useState([])

    // Auth State
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const [showAuthDialog, setShowAuthDialog] = useState(false)

    const [authStep, setAuthStep] = useState('INIT') // INIT, PHONE, OTP
    const [phoneNumber, setPhoneNumber] = useState('')
    const [otpInput, setOtpInput] = useState('')
    const [generatedOtp, setGeneratedOtp] = useState('')
    const [isProcessing, setIsProcessing] = useState(false)

    // User Profile State
    const [currentUser, setCurrentUser] = useState(null)
    const [showProfileDialog, setShowProfileDialog] = useState(false)

    const handleGoogleLogin = async () => {
        try {
            const res = await fetch('/api/auth/google', { method: 'POST' })
            const data = await res.json()
            if (data.url) {
                window.location.href = data.url;
            }
        } catch (e) {
            alert("Failed to start Google Login")
        }
    }

    const handleLogout = () => {
        if (typeof window !== 'undefined') {
            sessionStorage.removeItem('bird_booker_auth')
        }
        setIsAuthenticated(false)
        setCurrentUser(null)
        setShowAuthDialog(true)
        setShowProfileDialog(false)
        toast("Logged Out", { description: "You have been signed out successfully." })
    }

    useEffect(() => {
        // Check for persisted Google Auth from callback page
        if (typeof window !== 'undefined') {
            const stored = sessionStorage.getItem('bird_booker_auth')
            if (stored) {
                try {
                    const parsed = JSON.parse(stored)
                    if (parsed.authenticated) {
                        setIsAuthenticated(true)
                        setCurrentUser(parsed.user || { name: phoneNumber || 'User', method: parsed.method })
                        setShowAuthDialog(false)
                        toast("Welcome Back", { description: `Logged in as ${parsed.user?.name || 'User'}` })
                    }
                } catch (e) { console.error(e) }
            }
        }

        // Show Auth Dialog on Mount if not authenticated
        if (!isAuthenticated) {
            setShowAuthDialog(true)
        }

        const stations = generateClusteredBirds(3).sort((a, b) => a.name.localeCompare(b.name))
        setAllStations(stations)
        setStationOptions(stations.map(s => ({ value: s.id, label: s.name })))
        setMarkers(stations.map(s => ({ ...s, title: s.name, type: 'station' })))
    }, [isAuthenticated])

    const handleSendOtp = async () => {
        if (!phoneNumber || phoneNumber.length < 10) {
            alert("Please enter a valid WhatsApp number")
            return
        }
        setIsProcessing(true)

        try {
            const otp = Math.floor(100000 + Math.random() * 900000).toString()
            setGeneratedOtp(otp)

            const res = await fetch('/api/send-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phoneNumber, otp })
            })

            const result = await res.json()

            if (result.success) {
                setAuthStep('OTP')

                // Detailed Feedback
                const msgId = result.data?.messages?.[0]?.id || "Unknown ID";
                toast("Request Accepted by Meta", {
                    description: `Message ID: ${msgId}. Check WhatsApp now.`,
                    duration: 6000,
                })

                // Proactive help for Test Mode issues
                console.log("WhatsApp Response:", result);
                if (phoneNumber !== "9876543210") { // Don't annoy if obviously fake
                    setTimeout(() => {
                        toast("Not receiving it?", {
                            description: "Click here for likely reasons.",
                            action: {
                                label: "Troubleshoot",
                                onClick: () => alert(`⚠️ Common Test Mode Issues:\n\n1. UNVERIFIED NUMBER: You MUST add '${phoneNumber}' to the 'To' list in your Meta App Dashboard and verify it.\n\n2. 24H WINDOW: You must message the bot number first.\n\n3. EXPIRED TOKEN: The temporary token might be old.`)
                            }
                        })
                    }, 4000)
                }

            } else {
                console.error("WhatsApp API Error:", result)

                // Check if it's a server configuration error (missing env vars)
                if (result.error?.message?.includes('Server configuration') || result.error?.message?.includes('Missing')) {
                    setAuthStep('OTP')
                    toast("Server Config Issue", {
                        description: `Using Simulation. OTP: ${otp}. (Restart dev server after updating .env.local)`,
                        action: { label: "Copy", onClick: () => navigator.clipboard.writeText(otp) }
                    })
                    return;
                }

                // Check if it's the "Window Closed" error we specifically caught in the backend
                if (result.error?.message === "Window Closed") {
                    alert("⚠️ WhatsApp Policy Limitation\n\nWe could not send the OTP text because you haven't messaged the bot recently.\n\nCheck WhatsApp for a 'Hello World' template we just sent instead.\n\nREPLY to that message, then click 'Send OTP' again.")
                    return;
                }

                // Configuration Error
                const resultStr = JSON.stringify(result);
                const isConfigError = resultStr.includes("does not exist") || resultStr.includes("Permissions") || resultStr === '{}' || !result.error;

                if (isConfigError) {
                    setAuthStep('OTP')
                    toast("Dev Mode (API Config Error)", {
                        description: `Using Simulation. OTP: ${otp}`,
                        action: { label: "Copy", onClick: () => navigator.clipboard.writeText(otp) }
                    })
                } else {
                    // Actual sending error (e.g. invalid number)
                    alert(`WhatsApp Error: ${result.error?.error?.message || result.error?.message || JSON.stringify(result.error)}`)
                }
            }
        } catch (e) {
            console.error(e)
            // Fallback for network errors
            setAuthStep('OTP')
            toast("Network Error: Using Simulation", { description: `Your OTP is: ${otp}` })
        } finally {
            setIsProcessing(false)
        }
    }

    const handleVerifyOtp = () => {
        // Allow Generated OTP OR '123456' Master Key
        if (otpInput === generatedOtp || otpInput === "123456") {
            setIsProcessing(true)
            setTimeout(() => {
                const user = { name: `+${phoneNumber}`, phone: phoneNumber, method: 'whatsapp' }
                setCurrentUser(user)
                setIsAuthenticated(true)
                setShowAuthDialog(false)
                setIsProcessing(false)

                // Persist to sessionStorage
                if (typeof window !== 'undefined') {
                    sessionStorage.setItem('bird_booker_auth', JSON.stringify({
                        authenticated: true,
                        user,
                        method: 'whatsapp'
                    }))
                }

                toast("Login Successful", { description: "Welcome to Bird Booker Pro" })
            }, 1000)
        } else {
            alert("Invalid OTP. Try again.")
        }
    }

    const handleCalculate = () => {
        if (!fromStationId || !toStationId) return;
        if (fromStationId === toStationId) {
            alert("Source and Destination cannot be same");
            return;
        }

        const fromStation = allStations.find(s => s.id === fromStationId);
        const toStation = allStations.find(s => s.id === toStationId);
        const dist = getDistanceFromLatLonInKm(fromStation.lat, fromStation.lng, toStation.lat, toStation.lng);

        const minSpeed = 90;
        const maxSpeed = 120;
        const maxTimeMins = (dist / minSpeed) * 60;
        const minTimeMins = (dist / maxSpeed) * 60;

        const overhead = 4;
        const billableMin = minTimeMins + overhead;
        const billableMax = maxTimeMins + overhead;
        const ratePerMin = 2000 / 15;
        const minFare = Math.round(billableMin * ratePerMin);
        const maxFare = Math.round(billableMax * ratePerMin);

        const formatTime = (minutes) => {
            const h = Math.floor(minutes / 60);
            const m = Math.round(minutes % 60);
            if (h > 0) return `${h}h ${m}m`;
            return `${m} min`;
        }

        setBookingDetails({
            distance: dist.toFixed(2),
            timeRange: `${formatTime(minTimeMins)} - ${formatTime(maxTimeMins)}`,
            fareRange: `${minFare.toLocaleString('en-IN')} - ${maxFare.toLocaleString('en-IN')}`,
            from: fromStation.name,
            to: toStation.name
        });

        setMarkers([
            { ...fromStation, title: fromStation.name, type: 'station' },
            { ...toStation, title: toStation.name, type: 'station' }
        ]);

        setRoute([
            [fromStation.lat, fromStation.lng],
            [toStation.lat, toStation.lng]
        ]);

        setLat((fromStation.lat + toStation.lat) / 2);
        setLng((fromStation.lng + toStation.lng) / 2);

        if (dist < 50) setZoom(10);
        else if (dist < 200) setZoom(8);
        else if (dist < 500) setZoom(7);
        else setZoom(6);
    }

    const handleShowAllStations = () => {
        const nearbyMarkers = allStations.map(s => {
            const dist = getDistanceFromLatLonInKm(USER_LOC.lat, USER_LOC.lng, s.lat, s.lng);
            return {
                ...s,
                title: `${s.name} (${dist.toFixed(1)} km away)`,
                type: 'station'
            }
        })
        const userMarker = { lat: USER_LOC.lat, lng: USER_LOC.lng, title: "You are here", type: 'user' }
        setMarkers([userMarker, ...nearbyMarkers]);
        setRoute([]);
        setBookingDetails(null);
        setFromStationId("");
        setToStationId("");
        setLat(USER_LOC.lat);
        setLng(USER_LOC.lng);
        setZoom(7);
    }

    return (
        <div className="flex h-[calc(100vh-3.5rem)] flex-col lg:flex-row relative">

            {/* Auth Dialog */}
            <Dialog open={!isAuthenticated && showAuthDialog} onOpenChange={() => { }}>
                <DialogContent className="sm:max-w-md" onInteractOutside={(e) => e.preventDefault()}>
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <Train className="h-5 w-5 text-primary" />
                            Bird Booker Login
                        </DialogTitle>
                        <DialogDescription>
                            {authStep === 'INIT' && "Secure login via WhatsApp to continue."}
                            {authStep === 'OTP' && `Enter the OTP sent to +91 ${phoneNumber}`}
                        </DialogDescription>
                    </DialogHeader>

                    <div className="flex flex-col gap-4 py-4">
                        {/* STEP 1: INITIAL STATE */}
                        {authStep === 'INIT' && (
                            <div className="flex flex-col gap-3">
                                <div className="bg-muted p-3 rounded-lg flex flex-col gap-2">
                                    <label className="text-xs font-semibold text-muted-foreground">WhatsApp Number</label>
                                    <div className="flex items-center gap-2">
                                        <Input
                                            value={phoneNumber}
                                            onChange={(e) => setPhoneNumber(e.target.value)}
                                            placeholder="91 98765 43210"
                                            className="bg-background border-muted-foreground/20"
                                        />
                                    </div>
                                </div>

                                <Button
                                    className="bg-[#25D366] hover:bg-[#128C7E] text-white w-full font-bold"
                                    onClick={handleSendOtp}
                                    disabled={isProcessing}
                                    size="lg"
                                >
                                    {isProcessing ? <Loader2 className="animate-spin h-5 w-5" /> : <MessageCircle className="mr-2 h-5 w-5" />}
                                    Send OTP via WhatsApp
                                </Button>

                                <div className="relative my-2">
                                    <div className="absolute inset-0 flex items-center">
                                        <span className="w-full border-t" />
                                    </div>
                                    <div className="relative flex justify-center text-xs uppercase">
                                        <span className="bg-background px-2 text-muted-foreground">Or</span>
                                    </div>
                                </div>

                                <Button
                                    className="w-full"
                                    variant="outline"
                                    onClick={handleGoogleLogin}
                                    disabled={isProcessing}
                                >
                                    <Chrome className="mr-2 h-4 w-4" />
                                    Continue with Google
                                </Button>
                            </div>
                        )}

                        {/* STEP 2: OTP VERIFICATION */}
                        {authStep === 'OTP' && (
                            <div className="flex flex-col gap-3 animate-in fade-in slide-in-from-right-4">
                                <div className="bg-muted p-3 rounded-lg flex flex-col gap-2">
                                    <label className="text-xs font-semibold text-muted-foreground">One Time Password</label>
                                    <div className="flex items-center gap-2">
                                        <Lock className="h-4 w-4 opacity-50" />
                                        <Input
                                            value={otpInput}
                                            onChange={(e) => setOtpInput(e.target.value)}
                                            placeholder="XXXXXX"
                                            className="bg-background border-muted-foreground/20 font-mono tracking-widest text-center text-lg"
                                            maxLength={6}
                                        />
                                    </div>
                                </div>

                                <Button
                                    className="w-full font-bold"
                                    onClick={handleVerifyOtp}
                                    disabled={isProcessing}
                                >
                                    {isProcessing ? <Loader2 className="animate-spin h-4 w-4" /> : "Verify & Login"}
                                </Button>

                                <button
                                    onClick={() => setAuthStep('INIT')}
                                    className="text-xs text-center text-muted-foreground underline hover:text-primary"
                                >
                                    Change Number
                                </button>
                            </div>
                        )}
                    </div>
                </DialogContent>
            </Dialog>

            <div className={`flex w-full h-full flex-col lg:flex-row transition-opacity duration-500 ${!isAuthenticated ? 'opacity-20 pointer-events-none filter blur-sm' : ''}`}>
                <div className="w-full lg:w-96 border-r bg-card p-4 flex flex-col gap-6 overflow-y-auto">
                    {/* Header with User Profile */}
                    <div className="flex items-start justify-between">
                        <div>
                            <h1 className="text-2xl font-bold flex items-center gap-2 mb-2">
                                <Train className="h-6 w-6 text-primary" />
                                Bird Booker Pro
                            </h1>
                            <p className="text-sm text-muted-foreground">Premium bird travel across Central India.</p>
                        </div>

                        {/* User Profile Button */}
                        {isAuthenticated && currentUser && (
                            <div className="relative">
                                <button
                                    onClick={() => setShowProfileDialog(!showProfileDialog)}
                                    className="flex items-center gap-2 p-2 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
                                >
                                    {currentUser.picture ? (
                                        <img src={currentUser.picture} alt="Profile" className="h-8 w-8 rounded-full" />
                                    ) : (
                                        <User className="h-5 w-5 text-primary" />
                                    )}
                                </button>

                                {/* Profile Dropdown */}
                                {showProfileDialog && (
                                    <div className="absolute right-0 top-12 z-50 w-64 bg-card border rounded-lg shadow-lg p-4 animate-in fade-in slide-in-from-top-2">
                                        <div className="flex items-center gap-3 pb-3 border-b mb-3">
                                            {currentUser.picture ? (
                                                <img src={currentUser.picture} alt="Profile" className="h-10 w-10 rounded-full" />
                                            ) : (
                                                <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                                                    <User className="h-5 w-5 text-primary" />
                                                </div>
                                            )}
                                            <div className="flex-1 min-w-0">
                                                <p className="font-semibold truncate">{currentUser.name || 'User'}</p>
                                                <p className="text-xs text-muted-foreground truncate">
                                                    {currentUser.email || currentUser.phone || `via ${currentUser.method}`}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="space-y-1">
                                            <button
                                                onClick={() => {
                                                    setShowProfileDialog(false)
                                                    toast("Profile", {
                                                        description: `Name: ${currentUser.name}\nEmail: ${currentUser.email || 'N/A'}\nPhone: ${currentUser.phone || 'N/A'}\nLogin Method: ${currentUser.method}`
                                                    })
                                                }}
                                                className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-muted transition-colors text-left"
                                            >
                                                <User className="h-4 w-4" />
                                                View Profile
                                            </button>
                                            <button
                                                onClick={handleLogout}
                                                className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-destructive/10 text-destructive transition-colors text-left"
                                            >
                                                <LogOut className="h-4 w-4" />
                                                Logout
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-medium uppercase text-muted-foreground">Flight Planner</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {allStations.length > 0 ? (
                                <>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">From Station</label>
                                        <Combobox
                                            items={stationOptions}
                                            value={fromStationId}
                                            onChange={setFromStationId}
                                            placeholder="Type to search..."
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">To Station</label>
                                        <Combobox
                                            items={stationOptions}
                                            value={toStationId}
                                            onChange={setToStationId}
                                            placeholder="Type to search..."
                                        />
                                    </div>
                                </>
                            ) : (
                                <div className="flex items-center justify-center p-4 text-sm text-muted-foreground">
                                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                                    Initializing Network...
                                </div>
                            )}

                            <Button className="w-full" onClick={handleCalculate} disabled={!fromStationId || !toStationId}>
                                <Navigation className="mr-2 h-4 w-4" />
                                Calculate Fare & Route
                            </Button>
                        </CardContent>
                    </Card>

                    {bookingDetails && (
                        <Card className="bg-primary/5 border-primary/20 animate-in fade-in slide-in-from-bottom-2 duration-300">
                            <CardContent className="pt-6 space-y-4">

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                            <MapPin className="h-3 w-3" /> Distance
                                        </div>
                                        <div className="font-bold text-lg">{bookingDetails.distance} km</div>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                            <Clock className="h-3 w-3" /> Duration
                                        </div>
                                        <div className="font-bold text-lg leading-tight">{bookingDetails.timeRange}</div>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-dashed border-primary/20">
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="text-sm font-medium text-muted-foreground">Total Fare Estimate</span>
                                        <span className="text-xl font-black text-primary flex items-center">
                                            <IndianRupee className="h-4 w-4 mr-1" />
                                            {bookingDetails.fareRange}
                                        </span>
                                    </div>
                                    <p className="text-[10px] text-muted-foreground text-right italic">
                                        *Includes 4 min overhead (Take-off/Landing) @ ₹2000/15min
                                    </p>
                                </div>

                                <Button className="w-full font-bold shadow-lg shadow-primary/20" size="lg" onClick={() => alert("Booking Confirmed! (Simulation)")}>
                                    Book Ticket Now
                                </Button>
                            </CardContent>
                        </Card>
                    )}

                    <div className="mt-auto">
                        <h3 className="text-sm font-semibold mb-2">Network Status</h3>
                        <div className="text-xs text-muted-foreground bg-muted/50 p-3 rounded border">
                            <p>Active Stations: {allStations.length > 0 ? allStations.length : '...'}</p>
                            <p>Coverage: Central India</p>
                            <p>Hubs: {CITIES.length} Major Cities</p>
                        </div>
                    </div>
                </div>

                <div className="flex-1 bg-muted/20 relative w-full h-full min-h-[500px]">
                    <Map lat={lat} lng={lng} markers={markers} route={route} zoom={zoom} showCenterMarker={false} />

                    <div className="absolute bottom-8 right-8 z-[1000]">
                        <Button
                            className="shadow-xl rounded-full h-12 px-6 bg-background/90 text-foreground hover:bg-background border-2 border-primary/20 backdrop-blur-sm"
                            variant="outline"
                            onClick={handleShowAllStations}
                        >
                            <LocateFixed className="mr-2 h-5 w-5 text-primary" />
                            Nearby Bird Station
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
