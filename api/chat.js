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
            "https://router.huggingface.co/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${process.env.HF_TOKEN}`
                },
                body: JSON.stringify({
                    model: "openai/gpt-oss-120b:groq",
                    messages: [
                        {
                            role: "system",
                            content:
                                "You are an AI Career Assistant for students. " +
                                "Give clear, useful and beginner-friendly career advice."
                        },
                        {
                            role: "user",
                            content: question
                        }
                    ],
                    max_tokens: 500
                })
            }
        );

        const data = await response.json();

        console.log("Hugging Face response:", JSON.stringify(data, null, 2));

        if (!response.ok) {
            console.error("Hugging Face error:", data);

            return res.status(response.status).json({
                error: "AI request failed",
                details: data?.error || "Unknown Hugging Face error"
            });
        }

        const answer =
            data?.choices?.[0]?.message?.content ||
            "No answer received.";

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
