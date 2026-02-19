import styled from "styled-components";

export const ButtonContainer = styled.button`
    border-radius: 30px;
    color:white;
    background-color: ${({ variant }) => variant === "primary" ? "#917f86d0" : "#E4105D"};
    width: ${({ variant }) => variant === "primary" ? "120px" : "177px"};
    height: ${({ variant }) => variant === "primary" ? "25px" : "41px"};
    font-size: ${({variant}) => variant === "primary" ? "15px" : "20px"};
    margin-top: ${({variant}) => variant === "primary" ? "3px" : "0px"};

    &:hover{
      cursor:pointer;
    }
`