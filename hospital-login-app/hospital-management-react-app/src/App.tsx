import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import LoginPage from './components/LoginPage';
import Dashboard from './pages/Dashboard';
import { checkAuth } from './services/api';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  useEffect(() => {
    const authenticateUser = async () => {
      const authStatus = await checkAuth();
      setIsAuthenticated(authStatus);
    };
    authenticateUser();
  }, []);

  return (
    <Router>
      <Switch>
        <Route path="/" exact>
          {isAuthenticated ? <Dashboard /> : <LoginPage />}
        </Route>
      </Switch>
    </Router>
  );
};

export default App;