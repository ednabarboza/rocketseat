import { CreateButtonContainer, type GroupColor } from "./CreateButton.style"

interface CreateButtonProps {
    nameButton: string;
    color?: GroupColor;
}


export const CreateButton = ({nameButton, color="first"}: CreateButtonProps) => {
    return (
        <CreateButtonContainer colors={color}>{nameButton}</CreateButtonContainer>
    )
}