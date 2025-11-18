import { useNavigate } from "react-router-dom";
import styled from "styled-components";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  flex-wrap: wrap;
`;

const Button = styled.button`
  background: #0b388bff;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  margin-top: 16px;
  cursor: pointer;
  font-size: 18px;
`;

export default function Home() {
  const navigate = useNavigate();

  return (
    <Container>
      <h1>Bem vindo!</h1>
      <Button onClick={() => navigate("/palpite")}>Clique para começar</Button>
    </Container>
  );
}