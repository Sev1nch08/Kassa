import{useEffect, useState } from "react"
function Kassa(){
    const[data, setData]=useState([])
    const[savat, setSavat]=useState([])   
    console.log(data); 
    useEffecte(()=>{
        fetch('http://192.168.100.5:5000/api/products')
        .then((res)=>{return res.json()})
        .then(data =>setData(data))
    }, [])

  function addCard(p){
    const tanlanganProduct = data.find((item)=>{
        return p.id === item.id
    })
    if(tanlanganProduct){
        setSavat(savat.map(x => x.id === p.id ? {...tanlanganProduct.name, qty:tanlanganProduct.qty+1} :1))
    }
    setSavat([...savat, {...p,qty:1}])
  }
  return(
    <div>
        <h1>Kassa</h1>
        <table className="table">
            <thead>
                <tr>
                    <th scope="col">#</th>
                    <th scope="col">Nomi</th>
                    <th scope="col">Soni</th>
                    <th scope="col">Narxi</th>
                </tr>
            </thead>
            <tbody>
                <div className="savat">
                    <ul>
                        <h1>Savat</h1>
                        {savat.map((item)=>{
                            return(
                                <li key={item.id}>
                                   <span>{item.name}</span>
                                   <span>{item.qty}</span>
                                   <span>{item.price}</span>
                                </li>
                            )
                        })}
                    </ul>

                </div>
            </tbody>
        </table>
        
    </div>
  )









}