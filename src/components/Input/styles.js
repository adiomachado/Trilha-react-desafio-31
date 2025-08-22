import styled from 'styled-components';

export const InputContainer = styled.div`
    max-width: 100%;
    width: 100%;
    height: 30px;
    border-bottom: 1px solid #3B3458;

    display: flex;
    align-items: center;
    margin-bottom: 20px;
`
export const IconContainer = styled.div`
    margin-right: 10px;
`
export const InputText = styled.input`
    background: transparent;
    color: #FFFFFF;
    width: 100%;
    border: 0;
    height: 30px;
`

export const ErrorText = styled.p`
    font-family: 'Open Sans';
    font-style: normal;
    font-size: 12px;
    color: #FF0000
    margin-top: 5px;
`