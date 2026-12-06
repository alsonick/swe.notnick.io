import type { NextApiRequest, NextApiResponse } from "next";
import {
  FEEDBACK_MAX_LENGTH,
  FEEDBACK_NAME_MAX_LENGTH,
  THEME_COLOR,
} from "../../lib/constants";

// The webhook URL stays on the server: anyone holding it can post to the
// channel, so it must never reach the browser.
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<{ error?: string }>,
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const webhook = process.env.DISCORD_WEBHOOK_URL;
  if (!webhook) {
    console.error("DISCORD_WEBHOOK_URL is not set, so feedback can't be sent.");
    return res.status(500).json({ error: "Feedback isn't set up yet." });
  }

  const message =
    typeof req.body?.message === "string" ? req.body.message.trim() : "";
  if (!message) {
    return res.status(400).json({ error: "Write some feedback first." });
  }
  if (message.length > FEEDBACK_MAX_LENGTH) {
    return res.status(400).json({
      error: `Feedback can be at most ${FEEDBACK_MAX_LENGTH} characters.`,
    });
  }
  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  if (name.length > FEEDBACK_NAME_MAX_LENGTH) {
    return res.status(400).json({
      error: `Your name can be at most ${FEEDBACK_NAME_MAX_LENGTH} characters.`,
    });
  }

  try {
    const discord = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: `Nicholas | Software Engineering Practice Flashcards`,
        // Text from the public can't ping @everyone, roles or users.
        allowed_mentions: { parse: [] },
        embeds: [
          {
            title: "New Feedback",
            author: { name: name || "Anonymous" },
            description: message,
            color: parseInt(THEME_COLOR.slice(1), 16),
            timestamp: new Date().toISOString(),
          },
        ],
      }),
    });
    if (!discord.ok) {
      console.error(
        `Discord webhook returned ${discord.status}: ${await discord.text()}`,
      );
      return res
        .status(502)
        .json({ error: "Couldn't send your feedback. Please try again." });
    }
  } catch (error) {
    console.error("Discord webhook request failed:", error);
    return res
      .status(502)
      .json({ error: "Couldn't send your feedback. Please try again." });
  }

  return res.status(204).end();
}
