import type { Timestamp } from "firebase/firestore"

export type TransactionType = "income" | "expense"

// transaction stored in firestore
export type Transaction = {
    id: string
    userId: string
    title: string
    amount: number
    type: TransactionType
    category: string
    date: Timestamp
    merchant: string
    createdAt: Timestamp
    updatedAt: Timestamp
}

// data require to create tranaction
export type CreateTransactionInput = {
    title: string
    amount: number
    type: TransactionType
    category: string
    date: Date;
    merchant: string
}