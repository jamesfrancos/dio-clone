import { InputContainer } from "./styles"

export default function Input({variant,icon,placeholder,name,value,onChange}) {
  return (
    <InputContainer variant={variant}>
       <div id="icon">{icon}</div>
       <input name={name} placeholder={placeholder} value={value} onChange={onChange}></input>
    </InputContainer>
  )
}
