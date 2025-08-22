import { useNavigate } from "react-router-dom";

import bannerImage from "../../assets/banner-dio.png";
import { Button } from "../../components/Button";
import { Header } from "../../components/Header";

import { Container, Title, TitleHighLight, TextContent } from "./styles";

const Home = () => {

    const navigate = useNavigate();

    const handleClickSignIn = () => {
        console.log("Botão clicado");
        navigate('/login');
    }
    
    return (
        <>   
            <Header />  
            <Container>
                <div>
                    <Title>                 
                        <TitleHighLight>Implemente <br />
                        </TitleHighLight>                    
                        o seu futuro global agora!  
                    </Title>
                    <TextContent>
                        Domine as tecnologias utilizadas pelas empresas mais inovadoras do mundo e construa o seu portfólio
                        com projetos incríveis.
                    </TextContent>
                    <Button title="Começar agora" variant="secondary" onClick={handleClickSignIn}/>
                </div>
                <div>
                    <img src={bannerImage} alt="Imagem Principal" />   
                </div>
            </Container>
        </>
    )
}
export { Home };
// This code defines a simple React component named Home that renders a heading and a button.   