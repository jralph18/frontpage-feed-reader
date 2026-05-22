export class ApiError extends Error {
  statusCode: number;
  stack?: string | undefined;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class InvalidFeedError extends Error {
  constructor(message = "URL does not point to a valid RSS or Atom feed") {
    super(message);
    this.name = "InvalidFeedError";
  }
}

export function getDefaultErrorMessage(status: number): string {
  const messages: Record<number, string> = {
    400: "The request was invalid. Please check your input.",
    401: "Please log in to continue.",
    403: "You do not have permission to perform this action.",
    404: "The requested resource was not found.",
    409: "You already subscribe to this feed.",
    422: "The provided data is invalid.",
    429: "Too many requests. Please try again later.",
    500: "An internal server error occurred.",
    502: "The server is temporarily unavailable.",
    503: "The service is currently unavailable.",
    504: "The server took too long to respond.",
  };

  return messages[status] || "An unexpected error occurred.";
}
