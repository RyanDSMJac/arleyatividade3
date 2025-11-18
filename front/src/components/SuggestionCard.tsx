import styled from "styled-components";

const Card = styled.div`
  background-color: #000000ff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 20px;
  margin: 10px;
  text-align: center;
`;

const Numbers = styled.div`
  font-size: 24px;
  font-weight: bold;
  margin: 10px 0;
  color: #ffffffff;
`;

interface SuggestionCardProps {
  numbers: number[];
}

export default function SuggestionCard({ numbers }: SuggestionCardProps) {
  return (
    <Card>
      <Numbers>{numbers.join(" - ")}</Numbers>
    </Card>
  );
}