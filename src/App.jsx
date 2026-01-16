import { FaDollarSign } from "react-icons/fa6"
import { Route, Routes } from "react-router"
import Dashboard from "./pages/Dashboard"
import AddModal from "./components/AddModal"
import { useEffect, useState } from "react"

function App() {

  const categories = ["All Categories", "Food & Dining", "Transportation", "Shopping", "Entertainment", "Bills & Utilities", "Healthcare", "Travel", "Education", "Personal Care", "Others" ]

  const [expenses, setExpenses] = useState([])
  useEffect(() => {
    const aa = JSON.parse(localStorage.getItem("expenses")) || []
    setExpenses(aa)
  }, [])

  return (
    <>
      <Routes>
        <Route path="/dashboard" element={<Dashboard categories={categories} expenses={expenses}/>}/>
      </Routes>
    </>
  )
}

export default App
