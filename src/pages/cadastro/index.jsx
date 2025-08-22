import React from 'react'
import { MdEmail, MdLock, MdPeople, MdVerifiedUser } from "react-icons/md";

import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form"; 
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { api } from "../../services/api";

import { Button } from "../../components/Button";
import { Header } from "../../components/Header";
import { Input } from "../../components/Input";

import { Column, Container, CriarText, FazerLogin, JaTemConta, Row, Subtitle, Title,  Wrapper } from "./styles";

const schema = yup.object({
    name: yup.string().required("Nome obrigatório"),
    email: yup.string().email('Email inválido').required("E-mail obrigatório"),
    password: yup.string().min(3, 'Mínimo 3 caracteres').required('Senha obrigatória'),
}).required();

const Cadastro = () => {
    const navigate = useNavigate();
    const { control, handleSubmit, formState: { errors, isValid } } = useForm({
        resolver: yupResolver(schema),
        mode: "onChange",
        defaultValues: {
            name: "",
            email: "",
            password: ""
        }
    });

    const onSubmit = async (formData) => {
        try {
            const { data } = await api.post(`/users`, {
                name: formData.name,
                email: formData.email,
                password: formData.password
            });
            if (data && data.id) {
                alert("Cadastro realizado com sucesso!");
                navigate('/login');  // redirecionar para a página de login após o cadastro
            } else {
                alert("Erro ao cadastrar, tente novamente");
            }
        } catch (error) {
            console.error("Erro ao cadastrar:", error.response?.data || error.message);
            alert("Erro ao cadastrar, tente novamente");
        }
    };

    return (<>   
        <Header />  
        <Container>
            <Column>
                <Title>                 
                    A plataforma para você aprender com experts, dominar as principais tecnologias e entrar mais                       
                    rápido nas empresas mais desejadas. 
                </Title>
            </Column>
            <Column>
                <Wrapper>
                    <Title>Comece agora grátis</Title>
                    <Subtitle>Crie sua conta e make the change._</Subtitle>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Input name="name" errorMessage={errors.name?.message} control={control} placeholder="Nome" leftIcon={<MdPeople/>}/>
                        <Input name="email" errorMessage={errors.email?.message} control={control} placeholder="E-mail" leftIcon={<MdEmail />}/>
                        <Input name= "password" errorMessage={errors.password?.message}  control={control} placeholder="Senha" type="password" leftIcon={<MdLock />}/>
                        <Button title="Criar minha conta" variant="secondary"  type="submit" />
                        <Row>
                            <CriarText>
                                Ao clicar em &quot;Criar minha conta grátis&quot;, 
                                declaro que aceito as Políticas de 
                                Privacidade e os Termos de Uso da DIO.
                            </CriarText>
                        </Row>
                    </form>
                    <Row>
                        <JaTemConta>Já tenho Conta.</JaTemConta>
                        <FazerLogin onClick={() => navigate('/login')}>Fazer Login</FazerLogin>                        
                    </Row>
                </Wrapper>
            </Column>
        </Container>
    </>)
};

export { Cadastro };
