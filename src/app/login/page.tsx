
// src/app/login/page.jsx (Refactored Component)

"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

// --- shadcn/ui Component Imports ---
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardContent, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

// --- Custom/Config Imports ---
import { API_BASE } from "@/lib/config";
import { FormEvent } from "react"; // Assuming this is imported for type hinting
import { saveToken } from '@/lib/auth';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError(''); // Clear previous errors

    try {
      const res = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok || data.message === 'Login failed') {
        // Handle API-specific errors or bad response
        setError(data.message || 'Login failed. Please check your credentials.');
        return;
      }
      
      // Assuming successful login, save token and redirect
      saveToken(data.accessToken); // (Ensure you uncomment this line if needed)
      router.push('/dashboard');

    } catch (err) {
      // Handle network or unexpected errors
      setError('An unexpected error occurred. Please try again.');
    }
  };

  return (
    // 1. Centered Full-Screen Container
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-900 dark"> 
      <Card className="w-full max-w-sm">
        
        {/* 2. Card Header for Title and Description */}
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">Yo! Welcome Back</CardTitle>
          <CardDescription>
            Enter your username and password to sign in.
          </CardDescription>
        </CardHeader>

        {/* 3. Card Content for the Form */}
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-6">
            
         
            <div className="grid gap-2">
              <Label htmlFor="username">Username</Label>
              <Input 
                id="username"
                type="text"
                placeholder="USERNAME"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            
            {/* Password Field Group */}
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input 
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            
            {/* Error Message Display */}
            {error && (
              <p className="text-sm font-medium text-red-500">{error}</p>
            )}

            {/* Submit Button */}
            <Button type="submit" className="w-full">
              Sign In
            </Button>
          </form>
        </CardContent>

        {/* Separator and Footer for Registration Link */}
        <Separator className="mx-0" /> 

        <CardFooter className="flex justify-center pt-4">
          <Button 
            variant="link" 
            className="text-sm h-auto p-0" 
            onClick={() => router.push('/register')}
          >
            Don't have an account? Register
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}