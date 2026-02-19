import styled from 'styled-components';

export const CardContainer = styled.div`
    display:flex;
    flex-direction:column;
    border-radius:5px;
    margin: 3% 0%;
    height:320px;
    width:767px;
    background-color:#3B4651;

    #card_img{
      width:100%;
      height:50%;
    }

    #content{
      display:flex;
      flex-direction:column;
      margin-left:1%;
    }

    #profile{
      display:flex;
      flex-direction:row;
      margin: 1% 0;
    }

    #user_pic{
      border-radius:30px;
      width:32px;
      height:32px;
    }

    #profile_info{
      display:flex;
      flex-direction:column;
      margin-left:2%;
    }

    h1{
      color:white;
    }

    p{
      color:white;
      opacity:0.7;
      margin: 0.3% 0;
    }

    #likes{
      color:white;
      margin: 0 0;
    }

    span{
      display:flex;
      flex-direction:row;
      margin-top:1%;
    }

    #username{
      opacity:1;
      margin: 0 0;
    }

    #createdAt{
      margin: 0 0;
    }
`