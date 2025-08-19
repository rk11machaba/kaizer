import * as React from "react"
import { cn } from "@/lib/utils/cn"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'secondary' | 'ghost' | 'destructive' | 'glow'
  size?: 'sm' | 'md' | 'lg' | 'icon'
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'md', ...props }, ref) => {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          "disabled:opacity-50 disabled:pointer-events-none",
          "active:scale-95",
          {
            'default': "bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg",
            'secondary': "bg-secondary text-secondary-foreground hover:bg-secondary/80",
            'ghost': "hover:bg-muted hover:text-foreground",
            'destructive': "bg-destructive text-destructive-foreground hover:bg-destructive/90",
            'glow': "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/40",
          }[variant],
          {
            'sm': "h-9 px-3 text-sm",
            'md': "h-10 px-4 py-2",
            'lg': "h-11 px-8",
            'icon': "h-10 w-10",
          }[size],
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }