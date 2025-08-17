const Todocompo = ({data}) =>
{
return (
  <>
  <ul>
 {data.map((item) =>
(
  <li key={item}>
    {item.task}
  </li>
))}
  </ul>
  </>
)

}

export default Todocompo;