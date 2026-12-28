import { useState } from "react";
import type { SyntheticEvent } from "react";
import {
  AlertCircleIcon,
  ArrowRight01Icon,
  CheckmarkCircle04Icon,
  EyeIcon,
  LockPasswordIcon,
  Mail01Icon,
  ViewOffSlashIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Button,
  Checkbox,
  FieldError,
  Form,
  InputGroup,
  Label,
  Spinner,
  TextField,
  toast,
} from "@heroui/react";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { zodValidator } from "@tanstack/zod-adapter";
import { authClient } from "#/lib/auth-client";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";

const searchParams = z.object({
  redirect: z.string().regex(/^\/*/).optional(),
});

export const Route = createFileRoute("/_auth/sign-in")({
  head: () => ({
    meta: [{ title: "Sign in | Vegelivery" }],
  }),
  validateSearch: zodValidator(searchParams),
  component: SignInPage,
});

function SignInPage() {
  const { redirect: redirectURL } = Route.useSearch();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isPending, setIsPending] = useState(false);

  const signInFormSchema = z.object({
    email: z.email(),
    password: z.string().min(1, "Password cannot be empty."),
  });

  const signInMutation = useMutation({
    mutationFn: async (data: z.infer<typeof signInFormSchema>) => {
      const { data: session, error } = await authClient.signIn.email({
        email: data.email,
        password: data.password,
      });

      if (error) {
        throw new Error(error.message || "Invalid username or password.");
      }

      return session;
    },
    onSuccess: async () => {
      toast("Signin successfully.", {
        variant: "default",
        indicator: <HugeiconsIcon icon={CheckmarkCircle04Icon} />,
      });

      await navigate({ to: redirectURL || "/admin" });
    },
    onError: (error) => {
      toast("Signin failed", {
        description: error.message,
        variant: "danger",
        indicator: <HugeiconsIcon icon={AlertCircleIcon} />,
      });
    },
  });

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsPending(true);
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData);
    const parsed = signInFormSchema.safeParse(data);
    if (!parsed.success) {
      return;
    }

    try {
      await signInMutation.mutateAsync(parsed.data);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="flex flex-col">
      <div className="mb-8 flex flex-col gap-2">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Welcome back
        </h2>
        <p className="text-sm text-muted">
          Sign in to continue to your Vegelivery account.
        </p>
      </div>

      <Form
        className="flex flex-col gap-5"
        onSubmit={(e) => void handleSubmit(e)}
      >
        <TextField isRequired name="email" type="email">
          <Label>Email address</Label>
          <InputGroup>
            <InputGroup.Prefix>
              <HugeiconsIcon icon={Mail01Icon} className="size-4 text-muted" />
            </InputGroup.Prefix>
            <InputGroup.Input
              autoComplete="email"
              placeholder="you@example.com"
            />
          </InputGroup>
          <FieldError />
        </TextField>

        <TextField isRequired name="password">
          <Label>Password</Label>
          <InputGroup>
            <InputGroup.Prefix>
              <HugeiconsIcon
                icon={LockPasswordIcon}
                className="size-4 text-muted"
              />
            </InputGroup.Prefix>
            <InputGroup.Input
              autoComplete="current-password"
              placeholder="Enter your password"
              type={showPassword ? "text" : "password"}
            />
            <InputGroup.Suffix className="pe-0">
              <Button
                isIconOnly
                aria-label={showPassword ? "Hide password" : "Show password"}
                size="sm"
                variant="ghost"
                onPress={() => setShowPassword((visible) => !visible)}
              >
                <HugeiconsIcon
                  icon={showPassword ? ViewOffSlashIcon : EyeIcon}
                  className="size-4 text-muted"
                />
              </Button>
            </InputGroup.Suffix>
          </InputGroup>
          <FieldError />
        </TextField>

        <Checkbox name="remember" value="yes">
          <Checkbox.Content>
            <Checkbox.Control>
              <Checkbox.Indicator />
            </Checkbox.Control>
            <Label>Remember me</Label>
          </Checkbox.Content>
        </Checkbox>

        <Button
          className="mt-1"
          fullWidth
          isPending={isPending}
          size="lg"
          type="submit"
        >
          {({ isPending: pending }) => (
            <>
              {pending ? <Spinner color="current" size="sm" /> : null}
              {pending ? "Signing in..." : "Sign in"}
              {pending ? null : (
                <HugeiconsIcon icon={ArrowRight01Icon} className="size-4" />
              )}
            </>
          )}
        </Button>
      </Form>

      <p className="mt-8 text-center text-sm text-muted">
        Don&apos;t have an account?{" "}
        <Link
          to="/sign-up"
          className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
        >
          Sign up
        </Link>
      </p>
    </div>
  );
}
