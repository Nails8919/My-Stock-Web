import { Link } from "react-router"

interface CustomerType {
  _id: string,
  firstname: string,
  lastname: string,
  address: string,
  email: string,
  birthdate: string
  accounts: number[]
}

const ShowCustomer = ({ customer }: { customer: CustomerType }) => {
  
  return (
    <>
    {/* <Link to={`/transactions/${customer._id}`}> */}
      <div key={customer._id} className="mb-4 p-4 border rounded shadow bg-white hover:bg-gray-150 w-150">
        <p>First Name: {customer.firstname}</p>
        <p>Last Name: {customer.lastname}</p>
        <div>
          <p>Address: {customer.address}</p>
        </div>
        <p>Email: {customer.email}</p>
        <p>BirthDate: {customer.birthdate}</p>
        {/* <p>ID: {customer._id}</p> */}
        <div>Accounts: {customer.accounts.map((acct:number) => {
          return (
            <Link className ="mx-2 underline" to={`/transactions/${acct}`}>
              {acct}
            </Link>
          )
        })}
        </div>
      </div>
    {/* </Link> */}
    </>
  )
  
}

export default ShowCustomer