import React,{useState} from'react'
/*import Card from'./Components/Card';
import phr from'./assets/img/OIP.jpg'
import phr from'./assets/img/OIP.jpg'
*/
import PopupForm from'./Components/PopupForm';
import './App.css';

const App=() =>{
  
    
       /* <div className="card-container">
      <Card title="Medicin change"  description={<>img elements must have an alt prop,<br />either with meaningful text,<br/> or an empty string</>} 
        src={phr} 
      />
      <Card src={phr} title={"Medicin Change"} description={<>img elements must have an alt prop,<br/>either with meaningful text ,<br/>or an empty string</>}/>

    </div>*/
    const [show,setShow]=useState(false);
    const fromClose=()=>{
      setShow(false);
    }
   return(
    <div>
      {show?<PopupForm closeForm={fromClose}/>:
      (
        <button onClick={()=>setShow(true)}>open form</button>
      )}
    </div>
   ) 
}


export default App;
