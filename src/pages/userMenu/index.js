import { UserMenuContainer } from "./styles";
import Header from "../../components/Header";
import Card from "../../components/Card";
import RankUser from "../../components/RankUser";

export default function UserMenu() {
  return (
    <UserMenuContainer>
        <Header authenticated={true}></Header>
        <div id="userMenuContent">
            <div id="userMenuLeft">
                <h1>Feed</h1>
                <Card card_img="code.jpg" userPic="github-user.png" title="Projeto para curso de HTML e CSS " 
                description="Projeto feito no curso de html e css no bootcamp da dio do Global avanade..." 
                hashtags="#HTML #CSS #Javascript" likes="10" username="user54678" createdAt="1 hora atras"/>
                <Card card_img="code.jpg" userPic="github-user.png" title="Projeto para curso de HTML e CSS " 
                description="Projeto feito no curso de html e css no bootcamp da dio do Global avanade..." 
                hashtags="#HTML #CSS #Javascript" likes="10" username="user54678" createdAt="1 hora atras"/>
                <Card card_img="code.jpg" userPic="github-user.png" title="Projeto para curso de HTML e CSS " 
                description="Projeto feito no curso de html e css no bootcamp da dio do Global avanade..." 
                hashtags="#HTML #CSS #Javascript" likes="10" username="user54678" createdAt="1 hora atras"/>
            </div>
            <div id="userMenuRight">
                <h2># RANKING 5 TOP DA SEMANA</h2>
                <RankUser name="user54678" userPic="github-user.png" porcent="50%"/>
                <RankUser name="user54678" userPic="github-user.png" porcent="60%"/>
                <RankUser name="user54678" userPic="github-user.png" porcent="30%"/>
                <RankUser name="user54678" userPic="github-user.png" porcent="25%"/>
                <RankUser name="user54678" userPic="github-user.png" porcent="80%"/>
            </div>
        </div>
    </UserMenuContainer>
  )
}
