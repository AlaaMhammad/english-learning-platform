import { PrivacyPolicy } from './components/PrivacyPolicy';

export default function App() {
  return <PrivacyPolicy onBack={() => window.location.reload()} />;
}
