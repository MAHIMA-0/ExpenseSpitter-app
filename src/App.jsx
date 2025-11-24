import {useState} from 'react';
function App(){
  const[income,setIncome]=useState(0);
  const[expense,setExpense]=useState(0);
  const[balance,setBalance]=useState(0);
  const handleSubmit=(e)=>{
    e.preventDefault();

    if((!expense) || (!income)) {
      alert( `ENTER BOTH VALUES`);
      return
    }
    
    const b= parseFloat(income)-parseFloat(expense);
    const status= (b>0) ? "PROFIT" : "LOSS";
    setBalance(b);


  }
  return(
    <>
    <h1>EXPENSE TRACKER!!!</h1>
    <form onSubmit={handleSubmit}>
    INCOME:<input type="float" value={income} onChange={(e)=>setIncome(e.target.value)}/>
    EXPENSE:<input type="float" value={expense} onChange={(e)=>setExpense(e.target.value)}/>
    <button type="submit">Submit</button>
    </form>
    {balance && (<div>
      <p>${status}</p>
      <p>Your balance is:{balance}</p>
      </div>)}
    


    </>
  );
}
export default App;