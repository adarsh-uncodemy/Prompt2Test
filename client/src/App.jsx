import GenerateTest from "./pages/GenerateTest";

export default function App() {
  return (
    <div className="app">
      <header>
        <h1>Prompt2Test</h1>
        <p>Natural Language → Playwright Tests</p>
      </header>
      <GenerateTest />
    </div>
  );
}
