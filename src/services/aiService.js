import OpenAI from 'openai';

// Initialize OpenAI with environment variables
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const generateWorkout = async (user, preferences) => {
  try {
    const prompt = `Generate a personalized workout plan with the following requirements:

User Profile:
- Goals: ${user?.goals?.join(', ') || 'General Fitness'}
- Experience Level: ${user?.experienceLevel || 'beginner'}
- Available Equipment: ${preferences.equipment.join(', ') || 'Bodyweight'}

Workout Requirements:
- Duration: ${preferences.duration} minutes
- Focus Areas: ${preferences.focusAreas.join(', ')}
- Difficulty: ${preferences.difficulty}

Please respond with a JSON object containing:
{
  "duration": ${preferences.duration},
  "focusAreas": ["${preferences.focusAreas.join('", "')}"],
  "difficulty": "${preferences.difficulty}",
  "exercises": [
    {
      "name": "Exercise Name",
      "sets": 3,
      "reps": "10-15",
      "description": "Brief description of how to perform the exercise"
    }
  ]
}

Create 6-8 exercises that match the criteria. Make sure exercises are appropriate for the user's experience level and equipment available.`;

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a professional fitness trainer. Generate personalized workout plans in valid JSON format only. Do not include any other text or formatting."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 1000
    });

    const response = completion.choices[0].message.content;
    
    try {
      return JSON.parse(response);
    } catch (parseError) {
      console.warn('Failed to parse AI response, using fallback workout');
      throw new Error('AI response parsing failed');
    }
  } catch (error) {
    console.error('AI workout generation failed:', error);
    throw error;
  }
};