import { HeaderContainer } from "./styles"
import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"
import { FiSearch } from "react-icons/fi";
import { FaUserCircle } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import Button from "../Button"
import Input from "../Input"

export default function Header({authenticated}) {
  const navigate = useNavigate();

  return (
    <HeaderContainer authenticated={authenticated}>
      <div id="header_left">
        <img src="logo-dio.png" id="logo"></img>
        {authenticated ? <>
           <Input variant="primary" placeholder="Buscar" icon={<FiSearch size={20} color="white"/>}></Input>
           <p>Live Code</p>
           <p>Global</p> 
        </> : null}
      </div>
      <div id="header_right">
        {authenticated ? <>
          <FaUserCircle color="white" size="35"/>
          <IoIosArrowDown color="white" size="30" style={{marginTop:"5px"}}/>
        </> : 
          <>
          <Link to={"/"} id="home_link">Home</Link>
          <Button variant="primary" title="Entrar" onClick={() => navigate('/login')}/>
          <Button variant="primary" title="Cadastrar" onClick={() => navigate('/sign')}/>
          </>
        }
      </div>
    </HeaderContainer>
  )
}

//<input id="search" placeholder="Buscar"></input>
//<img src="user.png" id="user_img"></img>