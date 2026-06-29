import { ENV } from "./env";

interface ZoomTokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  scope: string;
}

interface ZoomMeetingResponse {
  id: number;
  uuid: string;
  host_id: string;
  topic: string;
  type: number;
  start_time: string;
  duration: number;
  timezone: string;
  created_at: string;
  join_url: string;
  password?: string;
}

interface ZoomMeetingCreateRequest {
  topic: string;
  type: number; // 1 = instant, 2 = scheduled
  start_time?: string;
  duration: number;
  timezone?: string;
  password?: string;
  settings?: {
    host_video?: boolean;
    participant_video?: boolean;
    join_before_host?: boolean;
    mute_upon_entry?: boolean;
    waiting_room?: boolean;
    auto_recording?: string;
  };
}

let cachedToken: { access_token: string; expires_at: number } | null = null;

/**
 * Get Zoom OAuth access token
 * Uses Server-to-Server OAuth flow
 */
export async function getZoomAccessToken(): Promise<string> {
  // Return cached token if still valid
  if (cachedToken && cachedToken.expires_at > Date.now()) {
    return cachedToken.access_token;
  }

  const auth = Buffer.from(
    `${ENV.zoomClientId}:${ENV.zoomClientSecret}`
  ).toString("base64");

  try {
    const response = await fetch("https://zoom.us/oauth/token", {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: "grant_type=account_credentials&account_id=" + ENV.zoomAccountId,
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Zoom OAuth failed: ${error}`);
    }

    const data = (await response.json()) as ZoomTokenResponse;

    // Cache token with 5-minute buffer before expiry
    cachedToken = {
      access_token: data.access_token,
      expires_at: Date.now() + (data.expires_in - 300) * 1000,
    };

    return data.access_token;
  } catch (error) {
    console.error("[Zoom OAuth] Token fetch failed:", error);
    throw error;
  }
}

/**
 * Create a Zoom meeting
 */
export async function createZoomMeeting(
  userId: number,
  meetingData: ZoomMeetingCreateRequest
): Promise<ZoomMeetingResponse> {
  const token = await getZoomAccessToken();

  try {
    const response = await fetch(
      `https://api.zoom.us/v2/users/${userId}/meetings`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(meetingData),
      }
    );

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Zoom meeting creation failed: ${error}`);
    }

    return (await response.json()) as ZoomMeetingResponse;
  } catch (error) {
    console.error("[Zoom API] Meeting creation failed:", error);
    throw error;
  }
}

/**
 * Get a Zoom meeting details
 */
export async function getZoomMeeting(
  userId: number,
  meetingId: string
): Promise<ZoomMeetingResponse> {
  const token = await getZoomAccessToken();

  try {
    const response = await fetch(
      `https://api.zoom.us/v2/users/${userId}/meetings/${meetingId}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Zoom meeting fetch failed: ${error}`);
    }

    return (await response.json()) as ZoomMeetingResponse;
  } catch (error) {
    console.error("[Zoom API] Meeting fetch failed:", error);
    throw error;
  }
}

/**
 * Update a Zoom meeting
 */
export async function updateZoomMeeting(
  userId: number,
  meetingId: string,
  meetingData: Partial<ZoomMeetingCreateRequest>
): Promise<void> {
  const token = await getZoomAccessToken();

  try {
    const response = await fetch(
      `https://api.zoom.us/v2/users/${userId}/meetings/${meetingId}`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(meetingData),
      }
    );

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Zoom meeting update failed: ${error}`);
    }
  } catch (error) {
    console.error("[Zoom API] Meeting update failed:", error);
    throw error;
  }
}

/**
 * Delete a Zoom meeting
 */
export async function deleteZoomMeeting(
  userId: number,
  meetingId: string
): Promise<void> {
  const token = await getZoomAccessToken();

  try {
    const response = await fetch(
      `https://api.zoom.us/v2/users/${userId}/meetings/${meetingId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Zoom meeting deletion failed: ${error}`);
    }
  } catch (error) {
    console.error("[Zoom API] Meeting deletion failed:", error);
    throw error;
  }
}
