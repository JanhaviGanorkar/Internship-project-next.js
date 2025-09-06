"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, EyeIcon, EyeOffIcon } from "lucide-react"

import { useState } from "react"

export default function Register() {
 
  const [showPassword, setShowPassword] = useState(false)

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Back Button */}
      <a href="/login" className="flex items-center text-sm text-gray-500 hover:text-gray-900">
        <ArrowLeft className="mr-2 h-5 w-5" />
        Back
      </a>

      <div className="flex flex-col gap-2">
        <h1 className="text-xl font-semibold text-gray-900">Register with email</h1>
        <p className="text-sm text-gray-500">Register using your email address.</p>
      </div>

      <div className="mt-4 rounded-xl bg-white">
        <div className="flex flex-col gap-4">
          {/* First Name and Last Name Inputs */}
          <div className="flex gap-4">
            <div className="text-left flex-1">
              <Label htmlFor="firstName" className="text-sm text-gray-700">First Name</Label>
              <Input
                id="firstName"
                type="text"
                placeholder="Jon"
                className="mt-1 block w-full rounded-md border-gray-300 p-2 text-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
              />
            </div>
            <div className="text-left flex-1">
              <Label htmlFor="lastName" className="text-sm text-gray-700">Last Name</Label>
              <Input
                id="lastName"
                type="text"
                placeholder="Doe"
                className="mt-1 block w-full rounded-md border-gray-300 p-2 text-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
              />
            </div>
          </div>

          {/* Email Input */}
          <div className="text-left">
            <Label htmlFor="email" className="text-sm text-gray-700">Email or Username</Label>
            <Input
              id="email"
              type="email"
              placeholder="bhavya@kandid.ai"
              className="mt-1 block w-full rounded-md border-gray-300 p-2 text-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
            />
          </div>

          {/* Password Input */}
          <div className="text-left relative">
            <Label htmlFor="password" className="text-sm text-gray-700">Password</Label>
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              className="mt-1 block w-full rounded-md p-2 text-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50 pr-10"
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="absolute inset-y-0 right-0 top-6 flex items-center pr-3 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? (
                <EyeOffIcon className="h-5 w-5" />
              ) : (
                <EyeIcon className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* Register Button */}
          <Button className="w-full rounded-4xl py-2  ">
            Register
          </Button>
        </div>
      </div>
      
      <div className="mt-4 flex justify-center gap-4 text-sm">
        <a href="/login" className="text-gray-500 hover:text-gray-900">Already have an account? Log in</a>
      </div>
    </div>
  )
}