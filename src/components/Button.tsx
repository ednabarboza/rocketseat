import { ButtonContainer, type ButtonVariant } from "./Button.styles";

interface ButtonProps {
  variant?: ButtonVariant;
}
export const Button = ({ variant = "primary" }: ButtonProps) => {
  return <ButtonContainer variants={variant}>Enviar</ButtonContainer>;
};
