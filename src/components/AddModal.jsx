import { useEffect, useState } from "react"

function AddModal({categories, setIsAddModalOpen, expenses}) {

    const [inputValues, setInputValues] = useState(
        {
            amount: 0,
            description: "",
            category: "",
            date: new Date().toISOString().split("T")[0]

        }
    )
    const handleChange = (e) => {
        const {name, value} = e.target
        setInputValues((prev) => ({
            ...prev,
            [name]: value
        }))
    }
    console.log(inputValues)
    const handleSubmit = (e) => {
        e.preventDefault()
        const data = {
            ...inputValues,
            id: Date.now()
        }
        localStorage.setItem("expenses", JSON.stringify([...expenses, data]))
        setIsAddModalOpen(false)
    }

    return (
        <>
            <div className="flex justify-center items-center fixed top-0 w-full h-full backdrop-blur-sm">
                <form className="flex flex-col gap-5 border border-gray-300 rounded-lg p-5 bg-white w-[35%]">
                    <div className="w-full">
                        <h2 className="text-2xl font-semibold">Add New Expenses</h2>
                    </div>
                    <div className="w-full">
                        <label className="font-medium">Amount ($)</label><br/>
                        <input className="w-full rounded-lg bg-gray-200 p-2 px-3" name="amount" value={inputValues.amount} onChange={handleChange} placeholder="0.00"/>
                    </div>
                    <div className="w-full">
                        <label className="font-medium">Description</label><br/>
                        <textarea className="w-full rounded-lg bg-gray-200 p-2 px-3 h-30" name="description" value={inputValues.description} onChange={handleChange} placeholder="Enter expense description..."></textarea>
                    </div>
                    <div className="w-full">
                        <label className="font-medium">Category</label><br/>
                        <select className="w-full rounded-lg bg-gray-200 p-2 px-3" name="category" value={inputValues.categories} onChange={handleChange}>
                            {
                                categories.slice(1, 11).map(item => 
                                    <option key={item} value={item}>{item}</option>
                                )
                            }
                        </select>
                    </div>
                    <div className="w-full">
                        <label className="font-medium">Date</label><br/>
                        <input className="w-full rounded-lg bg-gray-200 p-2 px-3" type="date" name="date" value={inputValues.date} onChange={handleChange} placeholder="16/01/2026"/>
                    </div>
                    <div className="w-full flex justify-between gap-3">
                        <button className="bg-black w-[50%] rounded-lg text-center text-white font-medium p-2 px-3" onClick={(e) => handleSubmit(e)}>Add Expense</button>
                        <button className="border border-solid w-[50%] rounded-lg border-gray-300 p-2 px-3 text-center" type="button" onClick={() => setIsAddModalOpen(false)}>Cancel</button>
                    </div>
                </form>
            </div>
        </>
    )
}

export default AddModal