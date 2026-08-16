export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Method not allowed"
        });
    }

    try {
        const { question } = req.body;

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
                    model: "gpt-4.1-mini",
                    input: [
                        {
                            role: "system",
                            content:
                                "You are an AI Career Assistant for AI Skill Path. Give concise, helpful career guidance about Data Analytics, Web Development, AI Engineering and Cyber Security. Recommend skills, learning paths, projects and career advice. Keep answers beginner-friendly."
                        },
                        {
                            role: "user",
                            content: question
                        }
                    ]
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json({
                error: data.error?.message || "AI request failed"
            });
        }

        const answer =
            data.output?.[0]?.content?.[0]?.text ||
            "Sorry, I could not generate an answer.";

        return res.status(200).json({
            answer: answer
        });

    } catch (error) {
        return res.status(500).json({
            error: "Server error. Please try again."
        });
    }
}