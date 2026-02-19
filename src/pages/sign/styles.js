import styled from 'styled-components';

export const SignContainer = styled.div`
    #sign_content{
       display:flex;
       flex-direction:row;
       justify-content:space-between;
    }

    #sign_left{
       color:white;
       font-size:28px;
       width:33%;
       margin-top:7%;
       margin-left:4%;
    }

    #sign_right{
       display:flex;
       flex-direction:column;
       margin-top:7%;
       margin-right:25%;
       width:20%;
    }

    #sign_right p{
       color:white;
       opacity:0.7;
       margin: 2% 0;
    }

    #sign_right h1{
       color:white;
       font-size:40px;
    }

    #sign_right form{
       display:flex;
       flex-direction:column;
    }

    #sign_right Form Button{
       margin: 5% auto;
    }

    #login_link{
       color:#23DD7A;
       text-decoration:none;
       margin-left:2%;
    }
`