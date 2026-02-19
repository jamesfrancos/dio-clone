import styled from 'styled-components';

export const HomeContainer = styled.div`
    #home_content{
      display:flex;
      flex-direction:row;
      justify-content:space-between;
      margin-top:8%;
      padding: 0 3%;
    }

    #home_left{
      display:flex;
      flex-direction:column;
      color:white;
    }

    h1{
      font-size: 80px;
    }

    #text_highlight{
      color:#E4105D;
    }

    p{
      opacity:0.7;
      margin: 2% 0;
      width:50%;
    }
`