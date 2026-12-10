import { useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowRight01Icon,
  EyeIcon,
  LockPasswordIcon,
  Mail01Icon,
  UserIcon,
  ViewOffSlashIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Button,
  Checkbox,
  Description,
  FieldError,
  Form,
  InputGroup,
  Label,
  Spinner,
  TextField,
} from "@heroui/react";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/_auth/sign-up")({
  head: () => ({
    meta: [{ title: "Create an account | Vegelivery" }],
  }),
  component: SignUpPage,
});

function SignUpPage() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isPending, setIsPending] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsPending(true);
    void signUp();
  };

  const signUp = async () => {
    try {
      // TODO: Replace with the real sign-up request to the API.
      await new Promise<void>((resolve) => {
        setTimeout(resolve, 700);
      });
      await navigate({ to: "/sign-in" });
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="flex flex-col">
      <div className="mb-8 flex flex-col gap-2">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Create your account</h2>
        <p className="text-sm text-muted">Fresh groceries are just a few details away.</p>
      </div>

      <Form className="flex flex-col gap-5" onSubmit={handleSubmit}>
        <TextField isRequired name="name">
          <Label>Full name</Label>
          <InputGroup>
            <InputGroup.Prefix>
              <HugeiconsIcon icon={UserIcon} className="size-4 text-muted" />
            </InputGroup.Prefix>
            <InputGroup.Input autoComplete="name" placeholder="Jordan Rivers" />
          </InputGroup>
          <FieldError />
        </TextField>

        <TextField isRequired name="email" type="email">
          <Label>Email address</Label>
          <InputGroup>
            <InputGroup.Prefix>
              <HugeiconsIcon icon={Mail01Icon} className="size-4 text-muted" />
            </InputGroup.Prefix>
            <InputGroup.Input autoComplete="email" placeholder="you@example.com" />
          </InputGroup>
          <FieldError />
        </TextField>

        <TextField
          isRequired
          minLength={8}
          name="password"
          validate={(value) => {
            if (value.length < 8) {
              return "Password must be at least 8 characters";
            }
            if (!/[A-Za-z]/.test(value) || !/[0-9]/.test(value)) {
              return "Use at least one letter and one number";
            }

            return null;
          }}
          value={password}
          onChange={setPassword}
        >
          <Label>Password</Label>
          <InputGroup>
            <InputGroup.Prefix>
              <HugeiconsIcon icon={LockPasswordIcon} className="size-4 text-muted" />
            </InputGroup.Prefix>
            <InputGroup.Input
              autoComplete="new-password"
              placeholder="Create a password"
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
          <Description>At least 8 characters with one letter and one number.</Description>
          <FieldError />
        </TextField>

        <TextField
          isRequired
          name="confirmPassword"
          type="password"
          validate={(value) => (value === password ? null : "Passwords do not match")}
        >
          <Label>Confirm password</Label>
          <InputGroup>
            <InputGroup.Prefix>
              <HugeiconsIcon icon={LockPasswordIcon} className="size-4 text-muted" />
            </InputGroup.Prefix>
            <InputGroup.Input
              autoComplete="new-password"
              placeholder="Re-enter your password"
              type={showPassword ? "text" : "password"}
            />
          </InputGroup>
          <FieldError />
        </TextField>

        <Checkbox isRequired name="terms" value="accepted">
          <Checkbox.Content>
            <Checkbox.Control>
              <Checkbox.Indicator />
            </Checkbox.Control>
            <Label>I agree to the Terms of Service and Privacy Policy</Label>
          </Checkbox.Content>
          <FieldError>You must accept the terms to continue.</FieldError>
        </Checkbox>

        <Button className="mt-1" fullWidth isPending={isPending} size="lg" type="submit">
          {({ isPending: pending }) => (
            <>
              {pending ? <Spinner color="current" size="sm" /> : null}
              {pending ? "Creating account..." : "Create account"}
              {pending ? null : <HugeiconsIcon icon={ArrowRight01Icon} className="size-4" />}
            </>
          )}
        </Button>
      </Form>

      <p className="mt-8 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link
          to="/sign-in"
          className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
