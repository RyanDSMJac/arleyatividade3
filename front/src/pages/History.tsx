import styled from "styled-components";
import { useSuggestion } from "../context/AppContext";
import SuggestionCard from "../components/SuggestionCard";

const Container = styled.div`
  text-align: center;
  padding: 40px;
`;

const List = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
`;

export default function History() {
  const { suggestions } = useSuggestion();

  return (
    <Container>
      <h2>Histórico de Sugestões</h2>
      {suggestions.length === 0 ? (
        <p>Nenhum palpite gerado ainda.</p>
      ) : (
        <List>
          {suggestions.map((s, index) => (
            <SuggestionCard key={index} numbers={s} />
          ))}
        </List>
      )}
    </Container>
  );
}