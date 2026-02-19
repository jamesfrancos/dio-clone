import styled from 'styled-components';

export const RankUserContainer = styled.div`
    display:flex;
    flex-direction:row;
    margin: 2% 0;

    #userPic{
      border-radius:30px;
      width:50px;
      height:50px;
      margin-right:3%;
    }

    #level{
       display:flex;
       flex-direction:column;
       color:white;
       margin-top:1%;
    }

    #total{
       border-radius:15px;
       width:100%;
       height:10px;
       background-color:white;
    }

    #progress{
       border-radius:15px;
       background-color:green;
       height:10px;
       position:relative;
       top:-10px;
       width:${({ porcent }) => porcent};
    }
`