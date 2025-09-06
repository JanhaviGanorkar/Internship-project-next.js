"use client"

import { Button } from "@/components/ui/button"
import { FcGoogle } from "react-icons/fc"
import { Mail } from "lucide-react"

export default function LoginCard() {
  
  return (
    <>
    <div className="gap-4">
      <div className="relative flex flex-col gap-4 text-center p-6 ">
 
  {/* Rest of your content here */}

      <h1 className="text-xl font-semibold text-black">Continue with an account</h1>
      <p className="text-sm text-muted-foreground">You must log in or register to continue.</p>

      <Button variant="outline"  className="w-full text-black rounded-4xl">
        <FcGoogle className="mr-2 h-5 w-5 " />
        Continue with Google
      </Button>

       <a
  href="/login/email"
  className="w-full rounded-4xl inline-flex items-center justify-center p-2 bg-primary text-white " 
>
  <Mail className="mr-2 h-5 w-5" />
  Login with Email
</a>

      <p className="text-sm text-muted-foreground">
        New User? <a href="/register" className="text-blue-600 hover:underline">Create New Account</a>
      </p>

      <p className="text-xs text-muted-foreground">
        By continuing, you agree to our{" "}
        <a href="/privacy" className="underline">Privacy Policy</a> and{" "}
        <a href="/terms" className="underline">T&Cs</a>
      </p>
</div>
    </div>
    </>
  )
}
