import { Router, Route, Switch } from 'wouter';
import { LandingPage } from './pages/LandingPage';
import { ForgePage } from './pages/ForgePage';
import { VaultPage } from './pages/VaultPage';
import { DiscoverPage } from './pages/DiscoverPage';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export default function App() {
  return (
    <Router base={base}>
      <Switch>
        <Route path="/forge"    component={ForgePage}    />
        <Route path="/vault"    component={VaultPage}    />
        <Route path="/discover" component={DiscoverPage} />
        <Route                  component={LandingPage}  />
      </Switch>
    </Router>
  );
}
