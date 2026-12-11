import { Button } from "@heroui/react";
import { createFileRoute } from "@tanstack/react-router";
import { authClient } from "../lib/auth-client";

export const Route = createFileRoute("/")({ component: App });

const handleClick = async () => {
  await authClient.signUp.email({
    email: "hook.nishant@gmail.com",
    password: "NISHant@17",
    name: "Nishant Bhagat",
  });
};

function App() {
  return (
    <main>
      <Button onClick={() => void handleClick()}>Hello</Button>
    </main>
  );
}
