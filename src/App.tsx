import { AppRoutes } from "./componets/routes/AppRoutes";
import { NotificationContainer } from "react-notifications";
import "react-notifications/lib/notifications.css";
import { AuthProvider } from "./core/context/AuthProvider";
import { Provider } from "react-redux";
import { store } from "./store/mapStore";

type Props = {};

export default function App({ }: Props) {
  return (
    <>
      <Provider store={store}>

        <AuthProvider>

          <NotificationContainer />
          <AppRoutes />
        </AuthProvider>
      </Provider>

    </>
  );
}
