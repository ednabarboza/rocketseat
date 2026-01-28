/* eslint-disable @typescript-eslint/no-empty-object-type */


import 'styled-components';
import { defaultThemeCreated } from '../styles/themes/default';

type ThemeType = typeof defaultThemeCreated;

declare module 'styled-components' {
  export interface DefaultTheme extends ThemeType {}
}

// obs: DefaultTheme é uma interface que já existe dentro do módulo 'styled-components', então aqui estamos apenas estendendo ela com as propriedades do nosso tema.

