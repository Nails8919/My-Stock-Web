// libraries
import { useEffect, useState } from 'react'
import ShowCustomer from './ShowCustomer'

// The ShowCustomers component is responsible for displaying a list of customers fetched from the backend API. It includes functionality for pagination and searching customers by name or email. The component maintains state variables for the complete list of customers, the filtered list of customers based on the search input, and the current page number. It uses the useEffect hook to fetch customer data whenever the page number changes, and it renders a list of ShowCustomer components for each customer in the filtered list. Additionally, it provides buttons for navigating between pages and an input field for searching customers.
const ShowCustomers = () => {
    interface CustomerType {
        _id: string,
        firstname: string,
        lastname: string,
        address: string,
        email: string,
        birthdate: string,
        accounts: number[]
    }

    //Code for handling the Next button click. It increments the page number by 1 when the Next button is clicked.
    const handlePageNext = () => {
        setPage(pg => pg + 1)
    }

    //Code for handling the Prev button click. It checks if the current page number minus 1 is less than or equal to 0. If it is, it sets the page number to 1 (the first page). Otherwise, it decrements the page number by 1.
    const handlePagePrev = () => {
        setPage(pg => {
            if (pg - 1 <= 0)
                return 1
            else
                return pg - 1

            //SetPageNum(pg - 1 <= 0 ? 1 : pg - 1) alternative to above if-else statement
        })
    }

    //Code for handling the search input change. It takes the search term entered by the user and filters the list of customers based on whether their first name, last name, or email includes the search term (case-insensitive). The filtered list of customers is then stored in the filteredCustomers state variable.
    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const searchTerm = e.target.value
        setFilteredCustomers(
            (allCustomers ?? []).filter(cust => {
                if (cust.firstname.toLowerCase().includes(searchTerm.toLowerCase()) || cust.lastname.toLowerCase().includes(searchTerm.toLowerCase()) || cust.email.toLowerCase().includes(searchTerm.toLowerCase()))
                    return cust
            })
        )
        // console.log("Search term: ", searchTerm)
    }

    //State variables for managing customer data, filtered customer data, and the current page number. allCustomers is used to store the complete list of customers fetched from the backend API, while filteredCustomers is used to store the list of customers that match the search criteria entered by the user. The page state variable keeps track of the current page number for pagination purposes.
    const [allCustomers, setAllCustomers] = useState<CustomerType[] | null>(null)
    const [filteredCustomers, setFilteredCustomers] = useState<CustomerType[] | null>(null)
    const [page, setPage] = useState<number>(1)

    //Code for fetching customers from the backend API. It constructs the URL for fetching customers based on the current page number and sends a GET request to that URL. The response is then parsed as JSON and stored in the allCustomers and filteredCustomers state variables.
    const fetchCustomers = (pgNum: number) => {
        console.log("Fetching customers for page: ", pgNum)
        const getCustomerURL = `http://localhost:4050/customers/pg${pgNum}`
        const getCustomersReq = new Request(
            getCustomerURL, {
            headers: {
                'Content-Type': 'application/json'
            },
        })

        // console.log("Fetching customers with URL: ", getCustomerURL)
        fetch(getCustomersReq)
            .then(res => res.json())
            .then(data => {
                console.log(data[0])
                setAllCustomers(data)
                setFilteredCustomers(data)
            })
    }

    useEffect(() => {
        fetchCustomers(page)
    }, [page])

    return (
        <>
            <div className="flex flex-col p-4 justify-center border-b-2 mb-4 text-xl font-bold text-center">


                <div className="justify-center border-b-2 mb-4 text-xl font-bold text-center">CUSTOMERS LIST</div>
                <input type="text" placeholder="Search by name or email" className="border p-2 mb-4 w-full rounded-lg" onChange={handleSearch} />
                {filteredCustomers && filteredCustomers.length > 0 ?
                    filteredCustomers.map((customer: CustomerType) => {
                        return (
                            <ShowCustomer key={customer._id} customer={customer} />
                        )
                    })
                    :
                    <p>No customers found</p>}
                <div className="justify-between flex gap-4 mt-4">
                    <button className="border p-3 w-24 cursor-pointer rounded-lg" onClick={handlePagePrev}>Prev</button>
                    <button className="border p-3 w-24 cursor-pointer rounded-lg" onClick={handlePageNext}>Next</button>
                </div>
            </div>
        </>
    )

}
export default ShowCustomers