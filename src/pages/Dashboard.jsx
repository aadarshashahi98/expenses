import { useEffect, useState } from "react"
import { CiCalendarDate } from "react-icons/ci"
import { FaRegEdit } from "react-icons/fa"
import { FaArrowTrendUp, FaPlus } from "react-icons/fa6"
import { FiDollarSign } from "react-icons/fi"
import { IoIosSearch } from "react-icons/io"
import { LuLogOut } from "react-icons/lu"
import { RiDeleteBinLine, RiPieChartLine } from "react-icons/ri"
import AddModal from "../components/AddModal"

function Dashboard({categories, expenses}) {

    const [isAddModalOpen, setIsAddModalOpen] = useState(false)
    const [total, setTotal] = useState(0)

    function calculateTotal() {
        expenses.map((item, index) => {
            setTotal(total + Number(item.amount))
        })
    }
    useEffect(()=> {
        calculateTotal()
    }, [])

    const items = [
        {
            name: "Total Expenses",
            icon: <FiDollarSign/>,
            value: total
        },
        {
            name: "This Month",
            icon: <CiCalendarDate/>,
            value: 2222.22
        },
        {
            name: "Total TRansaction",
            icon: <FaArrowTrendUp/>,
            value: 1
        },
        {
            name: "Categories",
            icon: <RiPieChartLine/>,
            value: 1
        }
    ]

    const filterType = ["Date", "Amount", "Category"]
    const tableHead = ["Date", "Category", "Description", "Amount"]

    function deleteExpense(id) {
        console.log("delete running")
        const filterList = expenses.filter(item => item.id !== id)
        localStorage.setItem("expenses", JSON.stringify(filterList))
    }



    return (
        <>
            <div className="">
                <div className="flex justify-between px-10 py-5 border border-solid border-y-gray-300">
                    <div>
                        <span className="font-semibold text-2xl">ExpenseTracker</span>
                    </div>
                    <div className="flex justify-between items-center gap-5">
                        <span className="text-gray-600">Welocme, John Doe</span>
                        <button className="flex items-center gap-5 border border-solid border-gray-400 px-2 py-1 rounded-lg"><LuLogOut/> Logout</button>
                    </div>
                </div>
            </div>
            <div className="bg-gray-100 px-10 py-5">
                <div className="flex justify-between">
                    {
                        items.map((item, index) => 
                            <div key={index} className="bg-white flex flex-col gap-10 p-5 rounded-lg w-[24%] border border-solid border-gray-300">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-lg font-medium">{item.name}</h3>
                                    <i className="text-gray-500 text-xl font-bold">{item.icon}</i>
                                </div>
                                <div>
                                    <span className="flex items-center text-black font-bold text-3xl">
                                        {(item.name === "Total Expenses" || item.name === "This Month") && <FiDollarSign/>}
                                        {item.value}
                                    </span>
                                </div>
                            </div>
                        )
                    }
                </div>
            </div>
            <div className="bg-gray-100 px-10 py-5">
                <div className="flex justify-between items-center">
                    <div className="bg-gray-300 gap-5 p-[0.5%] px-[0.2%] w-[12.5%] text-md font-medium rounded-2xl">
                        <span className="bg-white rounded-2xl p-[4%]">Expenses</span>
                        <span className="p-[4%]">Analytics</span>
                    </div>
                    <div>
                        <button className="flex gap-5 bg-black rounded-lg p-2 text-white font-medium items-center" onClick={() => setIsAddModalOpen(true)}><FaPlus/> Add Expenses</button>
                    </div>
                </div>
                <div className="my-10 flex flex-col gap-7 border border-solid border-gray-300 bg-white rounded-lg p-5">
                    <h3 className="text-lg">Expenses History</h3>
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3 bg-gray-200 w-[60%] pl-2 rounded-lg">
                            <i className="text-lg"><IoIosSearch/></i>
                            <input className="w-full h-full px-2 py-2" placeholder="Search expenses..."/>
                        </div>
                        <div className="w-[20%]">
                            <select className="bg-gray-200 p-2 rounded-lg w-full">
                                {
                                    categories.map(item => 
                                        <option key={item} value={item}>{item}</option>
                                    )
                                }
                            </select>
                        </div>
                        <div className="w-[12%]">
                            <select className="bg-gray-200 p-2 rounded-lg w-full">
                                {
                                    filterType.map(item =>
                                        <option key={item} value={item}>{item}</option>
                                    )
                                }
                            </select>
                        </div>
                    </div>
                    <div>
                        <table className="w-full">
                            <thead>
                                <tr>
                                    {
                                        tableHead.map(item =>
                                            <th className="text-left text-lg font-medium py-5" key={item}>{item}</th>
                                        )
                                    }
                                    <th className="text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    expenses.map((item, index) => 
                                        <tr key={index} className="border border-gray-300 border-x-0 border-b-0">
                                            <td className="py-2 pl-2">{item.date}</td>
                                            <td className="py-2">{item.description}</td>
                                            <td className="py-2">{item.category}</td>
                                            <td className="py-2">{item.amount}</td>
                                            <td className="flex py-2 pr-2 gap-2 items-center float-right">
                                                <i className="border border-solid border-gray-300 rounded-lg p-3"><FaRegEdit/></i>
                                                <i className="border border-solid border-gray-300 rounded-lg p-3 text-red-500" onClick={()=>deleteExpense(item.id)}><RiDeleteBinLine/></i>
                                            </td>
                                        </tr>
                                    )
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            {isAddModalOpen? <AddModal categories={categories} setIsAddModalOpen={setIsAddModalOpen} expenses={expenses}/>: null}
        </>
    )
}

export default Dashboard