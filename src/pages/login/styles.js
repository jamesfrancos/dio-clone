import styled from 'styled-components';

export const LoginContainer = styled.div`
    #login_content{
       display:flex;
       flex-direction:row;
       justify-content:space-between;
    }

    #login_left{
       color:white;
       width:50%;
       font-size:30px;
       margin-top:7%;
       margin-left:4%;
    }

    #login_right{
       display:flex;
       flex-direction:column;
       margin-top:7%;
       margin-right:15%;
    }

    #login_right h1{
       color:white;
       font-size:50px;
    }

    #login_right p{
       color:white;
       opacity:0.5;
       font-size:25px;
       margin: 2% 0;
    }

    #login_right form{
       display:flex;
       flex-direction:column;
    }

    #login_right form Button{
       margin: 5% auto;
    }

    #options{
       display:flex;
       flex-direction:row;
       justify-content:space-between;
    }

    #esqueci_senha{
       color:yellow;
       text-decoration:none;
    }

    #criar_conta{
       color:green;
       text-decoration:none;
    }
`