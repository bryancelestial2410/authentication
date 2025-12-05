// DashboardPage.jsx (Refactored Component)

"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

// --- shadcn/ui Component Imports ---
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

// --- Custom/Auth Imports ---
// Assuming these utility functions are correctly defined in your files:
import { getToken } from "@/lib/auth"; // Utility to get token
import { jwtDecode } from "jwt-decode"; // Library for decoding JWTs

// Define the expected structure of the decoded JWT payload
interface JwtPayload {
  sub: number; 
  username: string; 
  role: string; 
  exp: number; 
  iat: number; 
}


export default function DashboardPage() {
  const router = useRouter();
  const [username, setUsername] = useState('Guest');
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const storedToken = getToken();
    setToken(storedToken);

    if (storedToken) {
      try {
        // Decode the token to get user info
        const decoded = jwtDecode<JwtPayload>(storedToken); 
        if (decoded.username) {
          setUsername(decoded.username);
        }
      } catch (e) {
        console.error("Token decoding failed:", e);
        // Optional: Force logout if token is invalid
        handleLogout(); 
      }
    } else {
      // If no token is found, redirect to login
      router.push('/login');
    }
  }, [router]);

  const handleLogout = () => {
    // Remove token from localStorage
    localStorage.removeItem('token');
    router.push('/login');
  };

  if (!token) {
    // Show a minimal loader or nothing while checking token status
    return (
      <div className="flex justify-center items-center min-h-screen dark">
        <p className="text-white">Loading...</p>
      </div>
    );
  }

  return (
    // Centered Full-Screen Container (consistent with Login/Register)
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-900 dark">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">Welcome, {username}!</CardTitle>
          <CardDescription>
            You are successfully authenticated and viewing your private dashboard.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          
          {/* User Info Section */}
          <div className="grid gap-1">
            <h2 className="text-xl font-semibold">User Details</h2>
            <p className="text-sm text-muted-foreground">Username: **{username}**</p>
            {/* You could add role, last login, etc. here */}
          </div>

          <Separator />

          {/* Token Display Section */}
          <div className="grid gap-2">
            <h2 className="text-xl font-semibold">Your Bearer Token</h2>
            <p className="text-sm text-muted-foreground mb-2">
              This is your JWT. Treat it as sensitive information.
            </p>
            {/* Display token in a code block for easy viewing/copying */}
            <pre className="p-3 bg-gray-800 text-xs rounded-lg text-green-300 overflow-x-auto break-all">
              {token}
            </pre>
          </div>

          <Separator />

          {/* Logout Button */}
          <div className="pt-2">
            <Button 
              onClick={handleLogout} 
              variant="destructive" // Use destructive variant for a clear "danger" action
              className="w-full"
            >
              Sign Out
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}