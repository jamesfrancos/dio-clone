import { ButtonContainer } from "./styles"

export default function Button({variant,title,onClick,type}) {
  return (
    <ButtonContainer type={type} variant={variant} onClick={onClick}>
        {title}
    </ButtonContainer>
  )
}
