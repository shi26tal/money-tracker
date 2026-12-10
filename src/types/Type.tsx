import type { LucideIcon } from "lucide-react"

export type ButtonProps = {
    label: string,
    variant: "primary" | "outline",
    className?: string,
    disabled?: boolean,
    type?: "button" | "submit" ,
    onClick?: ()=> void
}

export type ModeProp = "login" | "signup"

export type TopbarProps = {
    title: string,
    subtitle: string
}

export type SidebarItemProps = {
    label: string,
    to: string,
    icon: LucideIcon
}