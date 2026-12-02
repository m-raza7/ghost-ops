const API_BASE_URL = (
  import.meta.env.VITE_GHOST_API_URL || "http://127.0.0.1:8000"
).replace(/\/+$/, "");

// ---------------------------------------------
// RESPONSE TYPES
// ---------------------------------------------

export interface GhostResponse {
  success: boolean;
  assistant?: string;
  message?: string;
  response?: string;
  status?: string;
  mode?: string;
}

export interface GhostStatus {
  assistant: string;
  status: "ONLINE" | "OFFLINE";
  mode?: string;
}

export interface GhostChatResponse {
  success: boolean;
  assistant: string;
  response: string;
}

export interface GhostCommandResponse {
  success: boolean;
  message: string;
}

export interface GhostVoiceResponse {
  success: boolean;
  transcript: string;
  response?: string;
  message?: string;
  assistant?: string;
  command_executed?: boolean;
}

// ---------------------------------------------
// CUSTOM API ERROR
// ---------------------------------------------

export class GhostApiError extends Error {
  public statusCode?: number;

  constructor(message: string, statusCode?: number) {
    super(message);
    this.name = "GhostApiError";
    this.statusCode = statusCode;
  }
}

// ---------------------------------------------
// RESPONSE HELPERS
// ---------------------------------------------

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function getErrorMessage(data: unknown, status: number): string {
  if (isRecord(data)) {
    const detail = data.detail;
    const message = data.message;

    if (typeof detail === "string" && detail.trim()) {
      return detail;
    }

    if (typeof message === "string" && message.trim()) {
      return message;
    }

    if (Array.isArray(detail)) {
      return detail
        .map((item) => {
          if (isRecord(item) && typeof item.msg === "string") {
            return item.msg;
          }

          return "";
        })
        .filter(Boolean)
        .join(", ");
    }
  }

  return `GHOST API error: ${status}`;
}

// ---------------------------------------------
// API REQUEST HANDLER
// ---------------------------------------------

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
  timeout = 30000,
): Promise<T> {
  const controller = new AbortController();

  const timeoutId = window.setTimeout(() => {
    controller.abort();
  }, timeout);

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      signal: controller.signal,
    });

    const data: unknown = await response.json().catch(() => null);

    if (!response.ok) {
      throw new GhostApiError(
        getErrorMessage(data, response.status),
        response.status,
      );
    }

    if (data === null || !isRecord(data)) {
      throw new GhostApiError(
        "Invalid response from GHOST backend.",
        response.status,
      );
    }

    return data as T;
  } catch (error) {
    if (error instanceof GhostApiError) {
      throw error;
    }

    if (error instanceof DOMException && error.name === "AbortError") {
      throw new GhostApiError("GHOST request timed out. Please try again.");
    }

    if (error instanceof TypeError) {
      throw new GhostApiError(
        "Unable to connect to GHOST backend. Make sure FastAPI is running.",
      );
    }

    throw new GhostApiError(
      error instanceof Error ? error.message : "Unexpected GHOST API error.",
    );
  } finally {
    window.clearTimeout(timeoutId);
  }
}

// ---------------------------------------------
// CHECK GHOST BACKEND STATUS
// ---------------------------------------------

export async function getGhostStatus(): Promise<GhostStatus> {
  const result = await apiRequest<GhostStatus>("/api/status", {
    method: "GET",
  });

  if (!result.status || !["ONLINE", "OFFLINE"].includes(result.status)) {
    throw new GhostApiError("Invalid GHOST status response.");
  }

  return result;
}

// ---------------------------------------------
// SEND TEXT MESSAGE TO GHOST AI
// ---------------------------------------------

export async function sendGhostMessage(
  message: string,
): Promise<GhostChatResponse> {
  const cleanMessage = message.trim();

  if (!cleanMessage) {
    throw new GhostApiError("Message cannot be empty.");
  }

  const result = await apiRequest<GhostChatResponse>(
    "/api/chat",
    {
      method: "POST",
      body: JSON.stringify({
        message: cleanMessage,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    },
    120000,
  );

  if (typeof result.success !== "boolean") {
    throw new GhostApiError("Invalid GHOST chat response.");
  }

  if (result.success && typeof result.response !== "string") {
    throw new GhostApiError("GHOST backend returned an invalid chat response.");
  }

  return result;
}

// ---------------------------------------------
// EXECUTE DESKTOP COMMAND
// ---------------------------------------------

export async function executeGhostCommand(
  command: string,
): Promise<GhostCommandResponse> {
  const cleanCommand = command.trim();

  if (!cleanCommand) {
    throw new GhostApiError("Command cannot be empty.");
  }

  const result = await apiRequest<GhostCommandResponse>(
    "/api/command",
    {
      method: "POST",
      body: JSON.stringify({
        command: cleanCommand,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    },
    30000,
  );

  if (
    typeof result.success !== "boolean" ||
    (result.success && typeof result.message !== "string")
  ) {
    throw new GhostApiError(
      "GHOST backend returned an invalid command response.",
    );
  }

  return result;
}

// ---------------------------------------------
// SEND MICROPHONE AUDIO FOR TRANSCRIPTION
// ---------------------------------------------

export async function transcribeGhostAudio(
  audio: Blob,
): Promise<GhostVoiceResponse> {
  if (!audio || audio.size === 0) {
    throw new GhostApiError("No audio recording found.");
  }

  const formData = new FormData();

  const extension = audio.type.includes("mp4")
    ? "mp4"
    : audio.type.includes("ogg")
      ? "ogg"
      : "webm";

  formData.append("audio", audio, `ghost-recording.${extension}`);

  const result = await apiRequest<GhostVoiceResponse>(
    "/api/voice/transcribe",
    {
      method: "POST",
      body: formData,
    },
    120000,
  );

  if (
    typeof result.success !== "boolean" ||
    typeof result.transcript !== "string"
  ) {
    throw new GhostApiError(
      "GHOST backend returned an invalid voice response.",
    );
  }

  return result;
}

// ---------------------------------------------
// CHECK BACKEND CONNECTION
// ---------------------------------------------

export async function isGhostConnected(): Promise<boolean> {
  try {
    const result = await getGhostStatus();

    return result.status === "ONLINE";
  } catch {
    return false;
  }
}

// ---------------------------------------------
// GET API BASE URL
// ---------------------------------------------

export function getGhostApiUrl(): string {
  return API_BASE_URL;
}
