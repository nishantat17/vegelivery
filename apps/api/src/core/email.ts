import type { CreateEmailResponseSuccess, ErrorResponse } from "resend";
import { Resend } from "resend";

import { env } from "../config/env.js";
import { logger } from "./logger.js";

const resend = new Resend(env.RESEND_API_KEY);
const emailLogger = logger.getChild(["email"]);

function toError(value: unknown): Error {
  if (value instanceof Error) {
    return value;
  }

  if (
    typeof value === "object" &&
    value !== null &&
    "message" in value &&
    typeof value.message === "string"
  ) {
    return new Error(value.message, { cause: value });
  }

  return new Error(String(value), { cause: value });
}

export const sendEmail = async ({
  to,
  subject,
  html,
}: {
  to: string;
  subject: string;
  html: string;
}): Promise<
  | {
      success: true;
      data: CreateEmailResponseSuccess;
    }
  | {
      success: false;
      error: ErrorResponse | Error;
    }
> => {
  try {
    const { data, error } = await resend.emails.send({
      from: "Vegelivery <nbhagat.dev@outlook.com>",
      to: [to],
      subject,
      html,
    });

    if (error) {
      emailLogger.error("Error sending email:", error);
      return { success: false, error };
    }

    return { success: true, data };
  } catch (error) {
    const normalizedError = toError(error);

    emailLogger.error(
      `Unexpected error sending email: ${normalizedError.message}`,
    );
    return { success: false, error: normalizedError };
  }
};

export type SendEmail = typeof sendEmail;
