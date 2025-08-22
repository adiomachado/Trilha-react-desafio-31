import React from 'react'
import { FiThumbsUp } from 'react-icons/fi';


import { 
    CardContainer,
    Content, 
    HasInfo, 
    ImageBackground, 
    PosInfo, 
    UserInfo, 
    UserPicture 
} from './styles';

const Card = () => {
    return (           
    <CardContainer>  
        <ImageBackground src='https://assets.dio.me/_HjYSVFAym1nie9pFvAnIRgAQIZcSz2b5sJOffQ3gZI/f:webp/h:450/q:70/L2FydGljbGVzL2NvdmVyLzY2NjZhMTc0LTEzMTQtNDZiOC1iNTRlLTUwMGE5NTJiZTk4Ny5qcGc' />
        <Content>
            <UserInfo>
                <UserPicture src='https://avatars.githubusercontent.com/u/6856141?v=4&size=64'/>
                <div>
                    <h4>Nome do usuário</h4>
                    <p>Há 8 minutos</p>
                </div>  
            </UserInfo>
            <PosInfo>
                <h4>Projeto para curso do HTML e CSS</h4>
                <p>Projeto feito o curso de html e css no bootcamp dio do Global avanade...<strong>Saiba mais</strong></p>
            </PosInfo>
            <HasInfo>
                <h4>#HTML #CSS #Javascript</h4>
                <p>
                    <FiThumbsUp /> 10
                </p>
            </HasInfo>  
        </Content>
    </CardContainer>    
  )
}

export { Card }