function RenderList(){
  const items=['Bengaluru','Mp','Hyderbad','TamilNadu','Andra'];
  return(
    <ul className="list-group">
      {items.map(item=> <li className="list-group-item" key={item} onClick={(event)=>console.log(event)}>{item}</li>)}
    </ul>
  )
}
export default RenderList;