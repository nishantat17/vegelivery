import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { authClient } from "./auth-client";

export const getSession = createServerFn().handler(async () => {
  const cookie = getRequestHeader("Cookie");

  if (!cookie) {
    return null;
  }

  const { data, error } = await authClient.getSession({
    fetchOptions: {
      headers: {
        cookie,
      },
    },
  });

  if (error) {
    return null;
  }

  return data;
});
