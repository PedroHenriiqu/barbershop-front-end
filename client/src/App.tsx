// BarberPro — App Router
// Design: Precision Dark — Swiss Minimalism SaaS Premium

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";

// Public pages
import Home from "./pages/Home";
import Barbearias from "./pages/Barbearias";
import BarbeariaDetalhes from "./pages/BarbeariaDetalhes";
import Agendamento from "./pages/Agendamento";

// Dashboard pages
import Dashboard from "./pages/Dashboard";
import DashboardAgendamentos from "./pages/DashboardAgendamentos";
import DashboardClientes from "./pages/DashboardClientes";
import DashboardServicos from "./pages/DashboardServicos";
import DashboardFinanceiro from "./pages/DashboardFinanceiro";
import DashboardRelatorios from "./pages/DashboardRelatorios";
import DashboardConfiguracoes from "./pages/DashboardConfiguracoes";

function Router() {
  return (
    <Switch>
      {/* Public routes */}
      <Route path="/" component={Home} />
      <Route path="/barbearias" component={Barbearias} />
      <Route path="/barbearias/:id" component={BarbeariaDetalhes} />
      <Route path="/agendamento/:id" component={Agendamento} />
      <Route path="/agendamento" component={() => <Agendamento />} />

      {/* Dashboard routes */}
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/dashboard/agendamentos" component={DashboardAgendamentos} />
      <Route path="/dashboard/clientes" component={DashboardClientes} />
      <Route path="/dashboard/servicos" component={DashboardServicos} />
      <Route path="/dashboard/financeiro" component={DashboardFinanceiro} />
      <Route path="/dashboard/relatorios" component={DashboardRelatorios} />
      <Route path="/dashboard/configuracoes" component={DashboardConfiguracoes} />

      {/* 404 */}
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster
            theme="dark"
            toastOptions={{
              style: {
                background: '#1F2937',
                border: '1px solid rgba(255,255,255,0.08)',
                color: '#fff',
              },
            }}
          />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
