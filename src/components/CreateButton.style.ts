import styled from "styled-components";

export type GroupColor = "first" | "second";

interface GroupColorProps {
  colors: GroupColor;
}

const groupColors = {
  first: "blue",
  second: "pink",
};

export const CreateButtonContainer = styled.button<GroupColorProps>`
  width: 120px;

  background: ${(props) => groupColors[props.colors]};
`;
