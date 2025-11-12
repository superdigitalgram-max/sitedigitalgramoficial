
import { BrowserRouter } from 'react-router-dom';
import { useRoutes } from 'react-router-dom';
import routes from './router/config';
import PurchaseNotification from './components/feature/PurchaseNotification';

function AppRoutes() {
  return useRoutes(routes);
}

function App() {
  return (
    <BrowserRouter basename={__BASE_PATH__}>
      <div className="App">
        <AppRoutes />
        <PurchaseNotification />
      </div>
    </BrowserRouter>
  );
}

export default App;
