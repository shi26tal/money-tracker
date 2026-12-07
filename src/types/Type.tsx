export type ButtonProps = {
    label: string,
    variant: "primary" | "outline",
    className?: string,
    type?: "button" | "submit" ,
    onClick?: ()=> void
}

export type ModeProp = "login" | "signup"