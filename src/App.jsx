import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'
import { use } from 'react'

function App() {

  const [summary, setSummary] = useState({
    income: 0,
    expenses: 0,
    balance: 0
  })
  const [file, setFile] = useState(null)
//When the app opens, call the backend.
  useEffect(() => {
    fetchSummary()
  }, [])

  const fetchSummary = async () => {
    try {
      const response = await axios.get( //calls the Spring Boot API
        "http://localhost:8080/api/reports/summary"
      )

      setSummary(response.data)

    }catch (error) {
      console.error("Error fetching summary:", error)
    }
  }

  const handleUpload = async () => {
    if (!file) {
      alert("Please choose a file")
      return
    }

    const formData = new FormData()
    formData.append("bank", "fnb")
    formData.append("file", file)
    formData.append("fileType", "pdf")
  

  try {
    await axios.post(
      "http://localhost:8080/api/upload-file",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      }
    )

    setSummary(response.data)

    alert("Statement uploaded successfully!")
  } catch (error) {
    console.error(error)
    alert("upload failed")
  }
}
  return (
    <div className="App">
    
      <h1>SmartBooks Dashboard</h1>

        <input 
          type="file" 
          onChange={(e) => setFile(e.target.files[0])}
          />
        <button onClick={handleUpload}>
      UploadStatement
      </button>

        <div className="card">
        <h2>Balance</h2>
        <p>R {summary.balance}</p>
      </div>

        <div className="card">
        <h2>Expenses</h2>
        <p>R {summary.expenses}</p>
        </div>

    </div>
  )
}

export default App