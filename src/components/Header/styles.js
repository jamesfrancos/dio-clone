import styled from 'styled-components';

export const HeaderContainer = styled.header`
   width: 100%;
   height:47px;
   background-color:black;
   display:flex;
   flex-direction:row;
   align-items:center;
   justify-content:space-between;
   padding:0 3%;

   p{
     color:white;
     font-size:20px;
     white-space: nowrap;
   }

   #search{
      border-radius:5px;
      border:0;
      background-color:#2D2D37;
      color:white;
      padding-left:2%;
      height:30px;
      width:60%;
   }

   #search::placeholder{
      color:white;
      opacity:0.5;
   }

   #logo{
      width:63px;
      height:25px;
   }

   #home_link{
      text-decoration:none;
      color:white;
      font-size:25px;
   }

   #user_img{
      width:63px;
      height:25px;
   }

   #header_right{
      margin-right:9%;
      display:flex;
      flex-direction:row;
      gap:${({ authenticated }) => authenticated === true ? "2px" : "15px"};
   }

   #header_left{
      display:flex;
      flex-direction:row;
      gap:15px;
      align-items:center;
   }
`