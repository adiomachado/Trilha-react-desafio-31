import React from "react";
import { MdEmail, MdLock } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form"
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

import { Button } from "../../components/Button";
import { Header } from "../../components/Header";
import { Input }  from "../../components/Input";

import { api } from "../../services/api";

import { Column, Container, CriarText, EsqueciText, Row, Subtitle, Title, Wrapper } from "./styles";

const schema = yup.object({
    email: yup.string().email('Email inválido').required("E-mail obrigatório"),
    password: yup.string().min(3, 'Mínimo 3 caracteres').required('Senha obrigatória'),
  }).required()

const Login = () => {

    const navigate = useNavigate();

    const { control, handleSubmit, formState: { errors, isValid } } = useForm({
        resolver: yupResolver(schema),
        mode: "onChange",
        defaultValues: {
            email: "",
            password: ""
        }
    });

    const onSubmit = async formData => {
        try {
            const { data } = await api.get('/users', {
                params: {
                    email: formData.email,
                    password: formData.password
                }
            });
            if (data.length > 0) {
                alert("Login realizado com sucesso!");
                localStorage.setItem('token', 'fake-token'); // ou data[0].accessToken se existir
                navigate('/feed');
            } else {
                alert("Email ou senha inválidos");
            }
        } catch (error) {
            alert("Email ou senha inválidos");
            console.error(error);
        }
    };
            /* se você quiser usar o token retornado pela API, faça assim:
            const { data } = await api.post('/users', {
                email: formData.email,
                password: formData.password
            });
            
            
            if (data && data.id) {
                alert("Login realizado com sucesso!");
                localStorage.setItem('token', data.accessToken);
                navigate('/feed');
            } else {
                alert("Email ou senha inválidos");
            }
        } catch (error) {
            alert("Email ou senha inválidos");
            console.error(error);
            }
        */ //
    
    
    const handleClickSignIn = () => {
        console.log("Botão clicado");
        navigate('/cadastro');
    };
    return (<>   
        <Header />  
        <Container>
            <Column>
                <Title>                 
                    A plataforma para você aprender as tecnologias mais procuradas do mercado e mudar                       
                    o seu futuro global agora!  
                </Title>
            </Column>
            <Column>
                <Wrapper>
                    <Title>Faça seu cadastro</Title>
                    <Subtitle>Faça seu login e make the change._</Subtitle>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Input name="email" errorMessage={errors.email?.message} control={control} placeholder="E-mail" leftIcon={<MdEmail />}/>
                        <Input name= "password" errorMessage={errors.password?.message}  control={control} placeholder="Senha" type="password" leftIcon={<MdLock />}/>
                        <Button title="Entrar" variant="secondary"  type="submit" />
                        <Row>
                            <EsqueciText>Esqueci minha senha</EsqueciText>
                            <CriarText onClick={() => navigate(`/cadastro`)}>Criar Conta</CriarText>
                        </Row>
                    </form>
                </Wrapper>
            </Column>
        </Container>
    </>)
}

export { Login };
// This code defines a simple React component named Home that renders a heading and a button.   