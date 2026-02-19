import { HomeContainer } from "./styles"
import Header from "../../components/Header"
import Button from "../../components/Button"
import { useNavigate } from "react-router-dom"

export default function Home() {
  const navigate = useNavigate();

  return (
    <HomeContainer>
      <Header></Header>
      <div id="home_content">
        <div id="home_left">
          <h1 id="text_highlight">Implemente</h1>
          <h1>o seu futuro global</h1>
          <h1>agora!</h1>
          <p>Domine as tecnologias utilizadas pelas empresas mais inovadoras do mundo e encare seu novo
            desafio profissional, evoluindo em comunidade com os melhores experts.</p>
          <Button variant="secundary" title="Começar agora" onClick={() => navigate('/login')}></Button>
        </div>
        <div id="home_right">
          <img src="banner.png"></img>
        </div>
    </div>
    </HomeContainer>
  )
}
