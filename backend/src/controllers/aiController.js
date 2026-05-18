const axios = require("axios");
const Employee = require("../models/Employee");

const buildEmployeeSummary = (employees) => {
  return employees
    .map((employee, index) => {
      return `${index + 1}. ${employee.employeeName}
Email: ${employee.email}
Department: ${employee.department}
Skills: ${employee.skills.join(", ")}
Performance Score: ${employee.performanceScore}
Years of Experience: ${employee.yearsOfExperience}`;
    })
    .join("\n\n");
};

const extractAiText = (data) => {
  const messageContent = data?.choices?.[0]?.message?.content;

  if (typeof messageContent === "string") {
    return messageContent;
  }

  if (Array.isArray(messageContent)) {
    return messageContent
      .map((item) => item.text || item.content || "")
      .filter(Boolean)
      .join("\n");
  }

  if (typeof data?.choices?.[0]?.text === "string") {
    return data.choices[0].text;
  }

  if (typeof data?.output_text === "string") {
    return data.output_text;
  }

  return "";
};

const generateRecommendation = async (req, res, next) => {
  try {
    if (!process.env.OPENROUTER_API_KEY || process.env.OPENROUTER_API_KEY === "your_openrouter_api_key") {
      res.status(400);
      throw new Error("OpenRouter API key is missing. Add OPENROUTER_API_KEY in .env");
    }

    const employees = await Employee.find({ createdBy: req.user._id }).sort({
      performanceScore: -1,
    });

    if (employees.length === 0) {
      res.status(404);
      throw new Error("No employees found. Add employee records first");
    }

    const employeeSummary = buildEmployeeSummary(employees);

    const prompt = `
You are an HR analytics assistant for a B.Tech examination project.
Analyze the employee data and generate a clear, beginner-friendly report.

Employee data:
${employeeSummary}

Return the answer using these exact headings:
1. Employee Ranking
2. Promotion Recommendations
3. Training Suggestions
4. AI Feedback For Each Employee
5. Final HR Summary

Rules:
- Rank employees using performance score, experience, and skills.
- Give practical training suggestions.
- Keep the tone professional and simple.
- Do not invent employees not present in the data.
`;

    const aiResponse = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: process.env.OPENROUTER_MODEL,
        messages: [
          {
            role: "system",
            content: "You generate HR performance analytics and recommendations.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.4,
        max_tokens: 1200,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": process.env.FRONTEND_URL || "http://localhost:5173",
          "X-OpenRouter-Title": "AI Employee Performance Analytics",
        },
      }
    );

    const recommendation = extractAiText(aiResponse.data);

    res.json({
      message: recommendation
        ? "AI recommendation generated successfully"
        : "OpenRouter returned successfully, but the provider response was empty",
      model: process.env.OPENROUTER_MODEL,
      recommendation: recommendation || "No AI response generated. Try sending the request again or use a different free model.",
    });
  } catch (error) {
    if (error.response?.data?.error?.message) {
      error.message = error.response.data.error.message;
      error.openRouterDetails = error.response.data.error;
    }

    next(error);
  }
};

module.exports = {
  generateRecommendation,
};
