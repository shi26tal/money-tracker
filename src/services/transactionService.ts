import { collection,addDoc,serverTimestamp,getDocs,query,where, doc, deleteDoc} from "firebase/firestore"
import { db } from "../firebase"
import type { CreateTransactionInput,Transaction } from "../types/transctionType"

// userId - identifies which user owns the transaction.
// data contain info in form entered
export const createTransaction = async(
    userId: string,
    data: CreateTransactionInput
) => {
    const transaction = collection(db, "transactions");

    await addDoc(transaction, {
        ...data, userId, createdAt: serverTimestamp(),updatedAt: serverTimestamp()
    })
}

export const getUserTransactions = async(
    userId: string
): Promise<Transaction[]> => {
    const transaction = collection(db, "transactions");
    // query lagayera filter garxa that return only document where the userId feild equals this loggedin user id
    // where (field,comparison,value)
    const transactionQuery = query(
        transaction,
        where("userId", "==", userId)
    )
    // getDocs() - Fetches multiple documents using a collection or query.
    const snapshot = await getDocs(transactionQuery)

    // This converts the returned Firestore documents into a normal JavaScript array of transaction objects.
    return snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data()
    })) as Transaction[]
}

export const deleteTransaction = async (transactionId: string) => {
    const transaction = doc(db,"transactions",transactionId)

    await deleteDoc(transaction)
}