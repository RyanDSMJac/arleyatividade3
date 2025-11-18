import { Link } from "react-router-dom";
import styled from "styled-components";

const Container = styled.header`
  background-color: #0b388bff;
  color: white;
  padding: 40px;
  text-align: center;
  justify-content: center;
  display-flex: center;
  flex-wrap: wrap;
  display: flex;
`;

const StyledLink = styled(Link)`
  color: white;
  text-decoration: none;
  margin: 0 15px;
  font-size: 18px;
`;

export default function Header() {
  return (
    <Container>
        <StyledLink to="/">Home</StyledLink>
        <StyledLink to="/palpite">Palpite</StyledLink>
        <StyledLink to="/historico">Histórico</StyledLink>
    </Container>
  );
}