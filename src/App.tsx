import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";

import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";

import { AuthPage } from "./pages/auth";

const App = () => {
  return (
    <MantineProvider>
      <Notifications />
      <AuthPage />
    </MantineProvider>
  );
};

export default App;
