import { CardContainer } from "./styles";
import { BiLike } from "react-icons/bi";

export default function Card({card_img,userPic,title,description,hashtags,likes,username,createdAt}) {
  return (
    <CardContainer>
        <img id="card_img" src={card_img}></img>
        <div id="content">
            <div id="profile">
                <img id="user_pic" src={userPic}></img>
                <div id="profile_info">
                    <p id="username">{username}</p>
                    <p id="createdAt">{createdAt}</p>
                </div>
            </div>
            <h1>{title}</h1>
            <p>{description}</p>
            <p>{hashtags}</p>
            <span>
                <BiLike color="white"/>
                <p id="likes">{likes}</p>
            </span>
        </div>
    </CardContainer>
  )
}
