import styled from "styled-components";

export const CardContainer = styled.div`
    width: 100%;  
    max-width: 800px;
    background-color: #3b5641;
    margin-botton: 24px;
`

export const ImageBackground = styled.img`
    width: 100%;
    height: 180px;
`
export const Content = styled.div`
    padding: 12px;
    display: flex;
    flex-direction: column;
    width: 100%;
`
export const UserInfo = styled.div`
    display: flex;
    flex-direction: row;
    margin-bottom: 12px;

    div {
        margin-left: 12px;
    }

    h4 {
        font-family: 'Open Sans';
        font-style: normal;
        font-weight: 700;
        font-size: 18px;
        line-height: 25px;
        color: #FFFFFF;
    }

    p {
        font-family: 'Open Sans';
        font-style: normal;
        font-weight: 400;
        font-size: 14px;
        line-height: 19px;
        color: #FFFFFF;
    }
`
export const UserPicture = styled.img`
    width: 32px;
    height: 32px;
    border-radius: 22px;
    border: 3px solid #FFFFFF;
`
export const PosInfo = styled.div`
    margin-bottom: 12px;

    h4 {
        font-family: 'Open Sans';
        font-style: normal;
        font-weight: 700;
        font-size: 18px;
        line-height: 25px; 
        color: #FFFFFF;
    }
    p {
        font-family: 'Open Sans';
        font-style: normal;
        font-weight: 400;
        font-size: 12px;
        line-height: 16px;
        color: #FFFFFF;
    }
`

export const HasInfo = styled.div`
    margin-top: 12px;

    h4 {
        font-family: 'Open Sans';
        font-style: normal;
        font-weight: 700;   
        font-size: 12px;
        line-height: 16px;
        color: #FFFFFF;
    }
    p {
        font-family: 'Open Sans';
        font-style: normal;
        font-weight: 700;
        font-size: 16px;
        line-height: 22px;      
        color: #FFFFFF;
    }
`
