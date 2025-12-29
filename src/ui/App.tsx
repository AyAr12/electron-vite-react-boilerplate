import "./App.css";
import { Button } from "./components/ui/button";

function App() {
  return (
    <div className="flex h-screen flex-col items-center justify-center bg-background px-6 text-center">
      <div className="space-y-6 max-w-xl">
        <h1 className="text-4xl font-bold tracking-tight">
          Electron + Vite + React
        </h1>

        <p className="text-muted-foreground text-lg">
          Ready-to-use boilerplate for building modern, fast, and maintainable
          desktop applications.
        </p>

        <div className="flex items-center justify-center gap-4">
          <Button>
            Get Started
          </Button>

          <Button variant="outline">
            Documentation
          </Button>
        </div>

        <div className="pt-6 space-y-2 text-sm text-muted-foreground">
          <p>
            Stack:{"  "}
            <span className="font-medium text-[#47848F]">Electron</span> ·{" "}
            <span className="font-medium text-[#646CFF]">Vite</span> ·{" "}
            <span className="font-medium text-[#61DAFB]">React</span> ·{" "}
            <span className="font-medium text-[#3178C6]">TypeScript</span> ·{" "}
            <span className="font-medium text-[#38BDF8]">Tailwind</span> ·{" "}
            <span className="font-medium">shadcn/ui</span>
          </p>

          <p className="text-xs">
            Created by{" "}
            <span className="font-semibold text-foreground">
              Ayoub El Assad
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
