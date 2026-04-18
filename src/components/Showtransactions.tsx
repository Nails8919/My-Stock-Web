import { useEffect, useState } from "react"
import { useParams } from "react-router"
import ShowTransaction from "./ShowTransaction"

// The ShowTransactions component is responsible for displaying a list of transactions for a specific customer. It uses the useParams hook to extract the customer ID from the URL parameters and fetches the transaction data from the backend API based on that ID. The component maintains a state variable for the transaction data and renders a list of ShowTransaction components for each transaction in the fetched data. If no transactions are found, it displays a message indicating that no transactions were found.
const Showtransactions = () => {
    interface Transaction {
        date: Date,
        amount: number,
        transaction_code: string,
        symbol: string,
        price: string,
        total: string
    }

    // Interface for the transaction data structure. It defines the properties of a transaction, including the date, amount, transaction code, symbol, price, and total. This interface is used to type the transaction data that will be fetched from the backend API and displayed in the ShowTransaction component.
    interface TransactionType {
        _id: string,
        account_id: number,
        transaction_count: number,
        bucket_start_date: Date,
        bucket_end_date: Date,
        transactions: Transaction[]
    }

//State variable for managing transaction data. It is initialized as undefined and will be updated with the transaction data fetched from the backend API.
    const [transaction, setTransaction] = useState<TransactionType[] | undefined>()
    const { custid } = useParams()
    const getTransactionsURL = `http://localhost:4050/transactions/${custid}`
    const getTransactionsReq = new Request(
        getTransactionsURL, {
        headers: {
            'Content-Type': 'application/json'
        },
    })

    //Code for fetching transactions from the backend API. It constructs the URL for fetching transactions based on the customer ID obtained from the URL parameters and sends a GET request to that URL. The response is then parsed as JSON and stored in the transaction state variable.
    useEffect(() => {
        fetch(getTransactionsReq)
            .then(res => res.json())
            .then(data => {
                setTransaction(data)
            })
    }, [])

    return (
        <>
            <div>Show Transactions</div>
            {/* {transactions && transactions.length > 0 ?
                transactions.map((transaction) => ( */}
                    <ShowTransaction transData={transaction} />
                {/* )) */}
                :
                <p>No transactions found</p>
        </>
    )
}
// export default ShowTransactions
export default Showtransactions