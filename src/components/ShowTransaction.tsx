

//interface for transaction data structure. It defines the properties of a transaction, including the date, amount, transaction code, symbol, price, and total. This interface is used to type the transaction data that will be fetched from the backend API and displayed in the ShowTransaction component.
interface Transaction {
    date: Date,
    amount: number,
    transaction_code: string,
    symbol: string,
    price: string,
    total: string
}

// Interface for the transaction data structure. It defines the properties of a transaction, including the account ID, transaction count, bucket start and end dates, and an array of transactions. This interface is used to type the transaction data that will be fetched from the backend API and displayed in the ShowTransaction component.
interface TransactionType {
    _id: string,
    account_id: number,
    transaction_count: number,
    bucket_start_date: Date,
    bucket_end_date: Date,
    transactions: Transaction
}

// The ShowTransaction component is responsible for displaying the details of a single transaction. It receives the transaction data as a prop and renders the account number, number of transactions, and the details of each transaction. It also includes a button to add the transaction to favorites, which triggers a POST request to the backend API when clicked. The component uses the transaction data to display the date, amount, transaction code, symbol, price, and total for each transaction in a structured format. If no transactions are found, it displays a message indicating that no transactions were found.
const ShowTransaction = ({ transData }: { transData: TransactionType }) => {
    const handleAddtoFaves = () => {
        const addtoFavesReq = new Request(
            `http://localhost:4050/customers/add/${transData.account_id}`,
            {
                method: 'POST'
            }
        )
        // console.log("Add to Faves clicked")
        fetch(`http://localhost:4050/customers/add/${transData.account_id}`)
    }
    return (
        <div key={transData._id}>
            <button className="bg-blue-500 text-white cursor-pointer px-4 py-2 rounded mb-4" onClick={handleAddtoFaves}>Add to Faves</button>
            <div>Account Number: {transData.account_id}</div>
            <div>Number of Transactions: {transData.transaction_count}</div>
            {
                transData.transactions.map((trn: Transaction) => (
                    <div key={trn.transaction_code} className="mx-4 my-2 p-2 border rounded">
                        <div>Date: {trn.date.toString()}</div>
                        <div>Amount: {trn.amount}</div>
                        <div>Transaction Code: {trn.transaction_code}</div>
                        <div>Symbol: {trn.symbol}</div>
                        <div>Price: {trn.price}</div>
                        <div>Total: {trn.total}</div>
                    </div>
                ))
            }
        </div>

    )
}

// export default ShowTransaction
export default ShowTransaction