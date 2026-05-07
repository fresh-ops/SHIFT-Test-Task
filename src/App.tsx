import "@mantine/core/styles.css";

import { MantineProvider } from "@mantine/core";

import { AuthPage } from "./pages/auth";

const App = () => {
  return (
    <MantineProvider>
      <AuthPage />
    </MantineProvider>
  );
};

export default App;
