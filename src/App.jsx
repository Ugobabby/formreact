import { useState } from 'react'
import './App.css'

function App() {

  const[formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "food"
  })

  const[error, setError] = useState("")
  const [success, setSuccess]= useState(false)
  const[submittedData, setsubmittedData] = useState(null)
  
  function handleChange(e){
    const {name, value} = e.target;

    setFormData((prev)=> ({
      ...prev,
      [name]: value
    }))
  }

  function handleSubmit(e){
    e.preventDefault();
    if(!formData.title || !formData.amount){
      setError("all field must be field")
      setSuccess(false)
      return;
    }
    if(formData.amount <= 0){
      setError("amount must be greater than zero")
      setSuccess(false)
      return;
    }
    setError("")
    setSuccess(true)
    setsubmittedData(formData)

    setFormData({
      title: "",
      amount: "",
      category: "food"
    })

  }

  return (
    <div style={{maxWidth: "400px", margin: "auto"}}>
      <h2>Add Expenses</h2>
      <form onSubmit={handleSubmit} >

        <input 
          type="text" 
          name='title'
          onChange={handleChange}
          value={formData.title}
          placeholder='expense title'
        /> 
        <br />
        <br />

        <input 
          type="number" 
          name='amount'
          onChange={handleChange}
          value={formData.amount}
          placeholder='Amount'
        />
        <br />
        <br />

        <select 
          name="category" 
          value={formData.category}
          onChange={handleChange}
        >
          <option value="food">food</option>
          <option value="transport">Transport</option>
          <option value="shopping">Shopping</option>

        </select>
        <br />
        <br />
        <button type='submit'>Add Expense</button>

      </form>

      {error && <p style={{color: "red"}}>{error}</p> }
      {success && <p style={{color: "green"}}>Expense added successfully</p> }

      {submittedData && (
        <div style={{marginTop: "20px"}}>
          <h3>Last Expense</h3>
          <p>Title: {submittedData.title}</p>
          <p>Amount: {submittedData.amount}</p>
          <p>Category: {submittedData.category}</p>
        </div>
      )}


    </div>
  )
}

export default App
