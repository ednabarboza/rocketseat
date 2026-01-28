// import { Button } from "./components/Button"
// import { CreateButton } from "./components/CreateButton"
import { ThemeProvider } from "styled-components";
import { BrowserRouter } from "react-router-dom";
import { defaultThemeCreated } from "./styles/themes/default";
import { GlobalStyle } from "./styles/global";
import { Router } from "./Router";
import { CyclesContextProvider } from "./contexts/CyclesContext";


function App() {

  return (
    <ThemeProvider theme={defaultThemeCreated}>
      <BrowserRouter>
      <CyclesContextProvider>
        <Router />
      </CyclesContextProvider>
      </BrowserRouter>
      {/* <Button variant="primary"/>
      <Button variant="secundary"/>
      <Button variant="danger"/>
      <Button variant="success"/>
      <Button />
      <br />
      <br />
      <CreateButton nameButton="Criar" color="second" />
      <CreateButton nameButton="Adicionar" /> */}

      <GlobalStyle />
    </ThemeProvider>
  );
}

export default App;
