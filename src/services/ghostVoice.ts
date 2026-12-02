const API_BASE_URL = (
  import.meta.env.VITE_GHOST_API_URL || "http://127.0.0.1:8000"
).replace(/\/+$/, "");

export type VoiceStatus =
  | "idle"
  | "requesting"
  | "listening"
  | "processing"
  | "error";

export interface VoiceTranscriptionResponse {
  success: boolean;
  transcript: string;
  response?: string;
  message?: string;
  assistant?: string;
  command_executed?: boolean;
}

export interface VoiceRecordingResult {
  blob: Blob;
  duration: number;
  mimeType: string;
}

export interface GhostVoiceOptions {
  maxDuration?: number;
  onStatusChange?: (status: VoiceStatus) => void;
  onError?: (message: string) => void;
  onRecordingComplete?: (recording: VoiceRecordingResult) => void;
}

export class GhostVoiceError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "GhostVoiceError";
  }
}

export class GhostVoice {
  private mediaStream: MediaStream | null = null;
  private mediaRecorder: MediaRecorder | null = null;
  private audioChunks: Blob[] = [];
  private recordingStartedAt = 0;
  private maxDuration: number;
  private status: VoiceStatus = "idle";
  private options: GhostVoiceOptions;

  private stopTimeout: ReturnType<typeof setTimeout> | null = null;

  constructor(options: GhostVoiceOptions = {}) {
    this.options = options;
    this.maxDuration = options.maxDuration ?? 15000;
  }

  private setStatus(status: VoiceStatus) {
    this.status = status;
    this.options.onStatusChange?.(status);
  }

  getStatus(): VoiceStatus {
    return this.status;
  }

  isRecording(): boolean {
    return this.mediaRecorder?.state === "recording";
  }

  private getSupportedMimeType(): string {
    const types = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"];

    for (const type of types) {
      if (MediaRecorder.isTypeSupported(type)) {
        return type;
      }
    }

    return "";
  }

  async startRecording(): Promise<void> {
    if (!navigator.mediaDevices?.getUserMedia) {
      throw new GhostVoiceError(
        "Microphone access is unavailable. Use HTTPS or localhost.",
      );
    }

    if (this.isRecording()) {
      return;
    }

    if (this.status === "processing") {
      throw new GhostVoiceError("GHOST is processing the previous recording.");
    }

    this.clearStopTimeout();
    this.audioChunks = [];
    this.setStatus("requesting");

    try {
      this.mediaStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
          channelCount: 1,
        },
      });

      const mimeType = this.getSupportedMimeType();

      this.mediaRecorder = mimeType
        ? new MediaRecorder(this.mediaStream, { mimeType })
        : new MediaRecorder(this.mediaStream);

      this.mediaRecorder.ondataavailable = (event: BlobEvent) => {
        if (event.data.size > 0) {
          this.audioChunks.push(event.data);
        }
      };

      this.mediaRecorder.onerror = () => {
        this.handleError("An error occurred while recording audio.");
      };

      this.mediaRecorder.start(250);

      this.recordingStartedAt = Date.now();
      this.setStatus("listening");

      // Automatically stop recording after the maximum duration.
      this.stopTimeout = setTimeout(() => {
        if (this.isRecording()) {
          void this.stopRecording();
        }
      }, this.maxDuration);
    } catch (error) {
      this.releaseMicrophone();
      this.setStatus("error");

      const message =
        error instanceof DOMException && error.name === "NotAllowedError"
          ? "Microphone permission denied. Please allow microphone access."
          : error instanceof DOMException && error.name === "NotFoundError"
            ? "No microphone was found on this device."
            : error instanceof Error
              ? error.message
              : "Unable to start microphone.";

      this.options.onError?.(message);
      throw new GhostVoiceError(message);
    }
  }

  async stopRecording(): Promise<VoiceRecordingResult> {
    if (!this.mediaRecorder || this.mediaRecorder.state !== "recording") {
      throw new GhostVoiceError("No active recording found.");
    }

    this.clearStopTimeout();

    const recorder = this.mediaRecorder;

    const result = await new Promise<VoiceRecordingResult>(
      (resolve, reject) => {
        recorder.onstop = () => {
          const mimeType = recorder.mimeType || "audio/webm";

          const blob = new Blob(this.audioChunks, {
            type: mimeType,
          });

          const duration = Date.now() - this.recordingStartedAt;

          this.releaseMicrophone();

          if (blob.size === 0) {
            this.setStatus("error");
            reject(new GhostVoiceError("The recording is empty."));
            return;
          }

          const recording = {
            blob,
            duration,
            mimeType,
          };

          this.options.onRecordingComplete?.(recording);

          resolve(recording);
        };

        recorder.onerror = () => {
          this.releaseMicrophone();
          this.setStatus("error");
          reject(new GhostVoiceError("Failed to finish recording."));
        };

        recorder.stop();
      },
    );

    return result;
  }

  async transcribeAudio(
    recording: VoiceRecordingResult,
  ): Promise<VoiceTranscriptionResponse> {
    if (!recording.blob.size) {
      throw new GhostVoiceError("No audio data available.");
    }

    this.setStatus("processing");

    try {
      const formData = new FormData();

      const extension = recording.mimeType.includes("mp4")
        ? "mp4"
        : recording.mimeType.includes("ogg")
          ? "ogg"
          : "webm";

      formData.append("audio", recording.blob, `ghost-recording.${extension}`);

      const response = await fetch(`${API_BASE_URL}/api/voice/transcribe`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new GhostVoiceError(
          data?.detail ||
            data?.message ||
            `Voice API error: ${response.status}`,
        );
      }

      if (!data || typeof data.transcript !== "string") {
        throw new GhostVoiceError(
          "Invalid transcription response from GHOST backend.",
        );
      }

      this.setStatus("idle");

      return data as VoiceTranscriptionResponse;
    } catch (error) {
      this.setStatus("error");

      const message =
        error instanceof Error ? error.message : "Unable to transcribe audio.";

      this.options.onError?.(message);

      throw new GhostVoiceError(message);
    }
  }

  async recordAndTranscribe(): Promise<VoiceTranscriptionResponse> {
    await this.startRecording();

    // Recording is stopped by the user or maxDuration.
    const recording = await this.waitForRecordingToStop();

    return this.transcribeAudio(recording);
  }

  private waitForRecordingToStop(): Promise<VoiceRecordingResult> {
    return new Promise((resolve, reject) => {
      const recorder = this.mediaRecorder;

      if (!recorder) {
        reject(new GhostVoiceError("Recorder is not initialized."));
        return;
      }

      recorder.addEventListener(
        "stop",
        () => {
          const mimeType = recorder.mimeType || "audio/webm";
          const blob = new Blob(this.audioChunks, { type: mimeType });

          const duration = Date.now() - this.recordingStartedAt;

          this.releaseMicrophone();

          if (!blob.size) {
            reject(new GhostVoiceError("Recording is empty."));
            return;
          }

          resolve({ blob, duration, mimeType });
        },
        { once: true },
      );
    });
  }

  private clearStopTimeout() {
    if (this.stopTimeout) {
      clearTimeout(this.stopTimeout);
      this.stopTimeout = null;
    }
  }

  private releaseMicrophone() {
    this.clearStopTimeout();

    this.mediaStream?.getTracks().forEach((track) => track.stop());

    this.mediaStream = null;
    this.mediaRecorder = null;
    this.audioChunks = [];
  }

  private handleError(message: string) {
    this.releaseMicrophone();
    this.setStatus("error");
    this.options.onError?.(message);
  }

  dispose() {
    this.clearStopTimeout();

    if (this.mediaRecorder?.state === "recording") {
      this.mediaRecorder.stop();
    }

    this.releaseMicrophone();
    this.setStatus("idle");
  }
}

export function createGhostVoice(options: GhostVoiceOptions = {}) {
  return new GhostVoice(options);
}
