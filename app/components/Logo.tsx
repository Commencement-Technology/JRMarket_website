import { Wine } from "lucide-react"

interface LogoProps {
  className?: string
}

export default function Logo({ className = "" }: LogoProps) {
  return (
    <div className={`flex items-center ${className}`}>
      <Wine className="w-8 h-8 mr-2" />
      <span className="font-bold text-xl">JR Market</span>
    </div>
  )
}

