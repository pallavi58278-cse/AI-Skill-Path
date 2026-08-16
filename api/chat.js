export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Method not allowed"
        });
    }

    try {
        const { question } = req.body || {};

        if (!question) {
            return res.status(400).json({
                error: "Question is required"
            });
        }

        const response = await fetch(
            "https://api.openai.com/v1/responses",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
                },
                body: JSON.stringify({
                    model: "gpt-5.6",
                    input:
                        "You are an AI Career Assistant for students. " +
                        "Give clear, useful and beginner-friendly career advice.\n\n" +
                        "Student question: " + question
                })
            }
        );

        const data = await response.json();

        console.log("OpenAI response:", JSON.stringify(data, null, 2));

        if (!response.ok) {
            console.error("OpenAI error:", data);

            return res.status(response.status).json({
                error: "AI request failed",
                details: data?.error?.message || "Unknown OpenAI error"
            });
        }

        // Get text from the Responses API output
        const answer =
            data.output
                ?.filter(item => item.type === "message")
                ?.flatMap(item => item.content || [])
                ?.filter(content => content.type === "output_text")
                ?.map(content => content.text)
                ?.join("\n") || "No answer received.";

        return res.status(200).json({
            answer
        });

    } catch (error) {
        console.error("Server error:", error);

        return res.status(500).json({
            error: "Server error",
            details: error.message
        });
    }
}
