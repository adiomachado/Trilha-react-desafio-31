import styled from "styled-components";


export const Container = styled.main`
    width: 100%;
    max-width: 80%;
    margin: 0 auto;
    margin-top: 12px;

    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;

`
export const Title = styled.h3`
    font-family: 'Open Sans';
    font-style: normal;
    font-weight: 400;
    font-size: 18px;
    margin-bottom: 12px;
    line-height: 12px;   
    color: #FFFFFF;
    padding: 0 12px;
`
export const TitleHighLight = styled.h3`
    font-family: 'Open Sans';
    font-style: normal;
    font-weight: 400;
    font-size: 18px;
    margin-bottom: 24px;  
    line-height: 12px;  
    color: #FFFFFF70;
`

export const Column = styled.div`
    flex:${({ flex }) => flex};
    padding-right: 12px; 
`;