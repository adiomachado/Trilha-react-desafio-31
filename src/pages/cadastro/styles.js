import styled from "styled-components";

export const Container = styled.main`
    width: 100%;
    max-width: 80%;
    margin: 0 auto;
    margin-top: 12px;
    display: flex;
    flex-direction: row;
    align-items: center;
`;

export const Wrapper = styled.div`
    max-width: 300px;
    margin: 0 auto;
`

export const Column = styled.div`
    flex: 1;
`
export const Row = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    margin-top: 20px;
`

export const Title = styled.h2`
    
    position: relative;
    top: 40px;

    width: 100%;   
    font-family: 'Open Sans';
    justify-content: space-between;
    font-style: normal;
    font-weight: 700;
    font-size: 28px;
    line-height: 100%;
    color: #FFFFFF;  
`;

export const Subtitle = styled.p`
    width: 100%;
    justify-content: space-between;
    font-family: 'Open Sans';
    font-weight: 450px;
    font-size: 18px;
    line-height: 100%;
    color: #FFFFFF70;
    
`;

export const Form = styled.form`
    width: 100%;    
    max-width: 400px;
    flex-direction: column;

`
export const CriarConta = styled.p`
    font-family: 'Open Sans';
    font-style: normal;
    font-weight: 700;
    font-size: 14px;
    line-height: 19px;

    color:rgb(185, 34, 107);
`
export const CriarText = styled.p`
    font-family: 'Open Sans';
    font-style: regular;
    width: 100%;
    justify-content: space-between;
    
    height: 75px;
    margin-top: 49px;
    font-size: 18px;
    line-height: 100%;
    letter-spacing: 0.0em;
    color: #FFFFFF;

`
export const EsqueciText = styled.p`
    font-family: 'Open Sans';
    font-style: normal;
    font-weight: 700;
    font-size: 14px;
    line-height: 19px;
    color: #E5E044;
`;

export const JaTemConta = styled.p`
    font-family: 'Open Sans';
    font-style: bold;
    font-weight: 400;
    font-size: 14px;
    line-height: 19px;
    color: #FFFFFF70;
`;

export const FazerLogin = styled.p`
    font-family: 'Open Sans';
    font-style: bold;
    font-weight: 185;
    font-size: 14px;
    line-height: 19px;
    color:rgb(68, 229, 122);
`;
export const ErrorMessage = styled.span`
    color:rgb(230, 18, 18)  ;
    font-size: 14px;
    margin-top: -8px;
    margin-bottom: 8px;
`;