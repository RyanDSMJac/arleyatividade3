import { useEffect, useState } from "react";
import styled from "styled-components";
import { generateSuggestion } from "../geracao"; // Assumindo que a função gera um array de números
import { useSuggestion } from "../context/AppContext";
import SuggestionCard from "../components/SuggestionCard";

const Container = styled.div`
  text-align: center;
  padding: 40px;
`;

const Button = styled.button`
  background: #1e90ff;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
`;

export default function Suggestion() {
  const [current, setCurrent] = useState<number[]>([]);  // Estado que armazena um array de números
  const { addSuggestion } = useSuggestion();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Chama a API para pegar o concurso mais recente
    fetch('http://localhost:3001/api/latest')
      .then(res => res.json())
      .then(data => {
        setCurrent([data.bola1, data.bola2, data.bola3, data.bola4, data.bola5, data.bola6]); // Popula o estado com o array de números
      })
      .catch(err => setError('Erro ao buscar concurso'));
  }, []);

  const handleNewSuggestion = () => {
    const newSug = generateSuggestion(); // Gera um novo array de números
    setCurrent(newSug); // Atualiza o estado com o novo array
    addSuggestion(newSug); // Adiciona a sugestão ao histórico (contexto)
  };

  return (
    <Container>
      <h2>Sugestão</h2>
      {error && <p>{error}</p>}
      <SuggestionCard numbers={current} />
      <Button onClick={handleNewSuggestion}>Nova sugestão</Button>
    </Container>
  );
}
