import { Link } from "react-router-dom";

import bannerImage from "../../assets/banner-dio.png";
import { Button } from "../../components/Button";
import { Card   } from "../../components/Card";
import { UserInfo } from "../../components/UserInfo";
import { Header } from "../../components/Header";

import { Container, Column, Title, TitleHighLight } from "./styles";

const Feed = () => {
    return (<>   
        <Header autenticado={true} />  
        <Container>
            <Column flex={3}>
                <Title>Feed</Title>
                <Card />
                <Card />
                
            </Column>
            <Column flex={1}>
                <TitleHighLight># RANKING 5 TOP DA SEMANA</TitleHighLight>
                <UserInfo percentual={75}  nome="Adio Machado"  image="https://avatars.githubusercontent.com/u/6856141?v=4&size=64"/>
                <UserInfo percentual={27}  nome="Adio Machado"  image="https://avatars.githubusercontent.com/u/6856141?v=4&size=64"/>
                <UserInfo percentual={85}  nome="Adio Machado"  image="https://avatars.githubusercontent.com/u/6856141?v=4&size=64"/>
                <UserInfo percentual={52}  nome="Adio Machado"  image="https://avatars.githubusercontent.com/u/6856141?v=4&size=64"/>
                <UserInfo percentual={11}  nome="Adio Machado"  image="https://avatars.githubusercontent.com/u/6856141?v=4&size=64"/>
            </Column>
        </Container>
    </>)
}
export { Feed };
// This code defines a simple React component named Home that renders a heading and a button.   