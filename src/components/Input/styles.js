import styled from 'styled-components'

export const InputContainer = styled.div`
    display:flex;
    flex-direction:row;
    background-color:${({ variant }) => variant === "primary" ? "#2D2D37" : "transparent"};
    border:none;
    border-bottom:${({ variant }) => variant === "primary" ? "0px" : "2px solid rgba(255, 255, 255, 0.4)"};
    border-radius:${({variant}) => variant === "primary" ? "5px" : "0px"};
    height:${({variant}) => variant === "primary" ? "30px" : "40px"};
    width:${({variant}) => variant === "primary" ? "100%" : "100%"};

    input{
       background-color:${({ variant }) => variant === "primary" ? "transparent" : "transparent"};
       border:none;
       color:white;
       width:100%;
       box-sizing:border-box;
       font-size:20px;
    }

    input:focus{
       outline:none;
    }

    input::placeholder{
       color:white;
       font-size:15px;
       opacity:0.5;
    }

    #icon{
       display:flex;
       align-items:center;
       justify-content:center;
       margin: 0 3%;
    }
`