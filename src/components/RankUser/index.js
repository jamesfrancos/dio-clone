import { RankUserContainer } from "./styles"

export default function RankUser({userPic,name,porcent}) {
  return (
    <RankUserContainer porcent={porcent}>
        <img id="userPic" src={userPic}></img>
        <div id="level">
            <h3>{name}</h3>
            <div id="total"></div>
            <div id="progress"></div>
        </div>
    </RankUserContainer>
  )
}
