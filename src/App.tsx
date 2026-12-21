import { AppConfig } from './config/appConfig';
import { TaskList } from './components/TaskList';

export default function App() {
  return (
    <div className="container">
      <header className="header">
        <h1>TaskPulse Web</h1>
        <span className={`badge ${AppConfig.isProd ? 'prod' : 'dev'}`}>
          {AppConfig.env.toUpperCase()}
        </span>
      </header>
      <main>
        <TaskList />
      </main>
    </div>
  );
}