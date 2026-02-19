import Button from "../../components/Button"
import Header from "../../components/Header"
import Input from "../../components/Input"
import { LoginContainer } from "./styles"
import {MdEmail,MdLock} from 'react-icons/md'
import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"
import { useState } from "react"
import { api } from "../../services/api"

export default function Login() {

  const [formData, setFormData] = useState({email: "",senha: ""});
  const [err,setErr] = useState(false);
  const navigate = useNavigate();
  
  const setData = (e) => {
    const { name, value } = e.target;
  
    setFormData((prev) => ({
        ...prev,
        [name]: value
      }));
   };
  
  const submitData = async (e) => {
    e.preventDefault();

    try{
      const { data } = await api.get("/users", {
        params: {
          email: formData.email,
        }
       });
       if(data.length){
        const user = data[0]
        if(user.senha !== formData.senha){
          setErr(true)
        }
        navigate("/menu")
       }else{
        setErr(true)
       }
    }catch (error) {
      console.error(error);
    }
   };


  return (
    <LoginContainer>
        <Header></Header>
        <div id="login_content">
            <div id="login_left">
                <h1>A plataforma para você aprender com experts, dominar as principais tecnologias
                 e entrar mais rápido nas empresas mais desejadas.</h1>
            </div>
            <div id="login_right">
                <h1>Faça seu cadastro</h1>
                <p>Faça seu login e make the change._</p>
                <form onSubmit={submitData}>
                    <Input name="email" variant="secundary" icon={<MdEmail color="#8647AD"/>} placeholder="E-mail" value={formData.email} onChange={setData}></Input>
                    <Input name="senha" variant="secundary" icon={<MdLock color="#8647AD"/>} placeholder="Senha" value={formData.senha} onChange={setData}></Input>
                    <Button variant="secundary" title="Entrar" type="submit"></Button>
                    {err ? <p style={{color:"red",margin:"auto auto"}}>email ou senha invalidos</p> : null}
                </form>
                <div id="options">
                    <Link id="esqueci_senha">Esqueci minha senha</Link>
                    <Link id="criar_conta" to='/sign'>Criar Conta</Link>
                </div>
            </div>
        </div>
    </LoginContainer>
  )
}
