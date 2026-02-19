import { SignContainer } from "./styles";
import Header from "../../components/Header";
import { Form } from "react-router-dom";
import Input from "../../components/Input";
import {MdEmail,MdLock} from 'react-icons/md';
import { CiUser } from "react-icons/ci";
import Button from "../../components/Button";
import { Link } from "react-router-dom";
import { useState } from "react";
import {api} from '../../services/api'
import { useNavigate } from "react-router-dom";


export default function Sign() {
  const [formData, setFormData] = useState({nome:"",email: "",senha: ""});
  const [err,setErr] = useState(false);
  const navigate = useNavigate();

  const setData = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const submitData = async (e) =>{
    e.preventDefault();
    
    try {
    const { data: users } = await api.get("/users");
     
    const validate = users.some((user) => user.email === formData.email);

    if (validate) {
      setErr(true);
      return;
    }

    await api.post("/users", formData);
    navigate("/login");

    }catch (error) {
      console.error(error);
    }
  }

  return (
    <SignContainer>
        <Header></Header>
        <div id="sign_content">
            <div id="sign_left">
              <h1>A plataforma para você aprender com experts, dominar as principais tecnologias e entrar mais rápido nas empresas mais desejadas.</h1>
            </div>
            <div id="sign_right">
              <h1>Comece agora grátis</h1>
              <p>Crie sua conta e make the change._</p>
              <form onSubmit={submitData}>
                <Input name="nome" variant="secundary" icon={<CiUser color="#8647AD"/>} placeholder="Nome Completo" value={formData.nome} onChange={setData}/>
                <Input name="email" variant="secundary" icon={<MdEmail color="#8647AD"/>} placeholder="E-mail" value={formData.email} onChange={setData}/>
                <Input name="senha" variant="secundary" icon={<MdLock color="#8647AD"/>} placeholder="Senha" value={formData.senha} onChange={setData}/>
                <Button variant="secundary" title="Criar minha Conta" type="submit"/>
                {err ? <p style={{color:"red",margin:"auto auto"}}>dados invalidos</p> : null}
              </form>
              <p>Ao clicar em "criar minha conta grátis", declaro que aceito as Políticas de Privacidade e os Termos de Uso da DIO.</p>
              <p>Já tenho conta.<Link to='/login' id="login_link">Fazer Login</Link></p>
            </div>
        </div>
    </SignContainer>
  )
}
