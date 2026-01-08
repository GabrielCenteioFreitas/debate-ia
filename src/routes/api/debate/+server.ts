import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from '@google/generative-ai';
import { json } from '@sveltejs/kit';
import { GOOGLE_API_KEY } from '$env/static/private';

const genAI = new GoogleGenerativeAI(GOOGLE_API_KEY);

const safetySettings = [
	{
		category: HarmCategory.HARM_CATEGORY_HARASSMENT,
		threshold: HarmBlockThreshold.BLOCK_ONLY_HIGH
	},
	{
		category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
		threshold: HarmBlockThreshold.BLOCK_ONLY_HIGH
	},
	{
		category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
		threshold: HarmBlockThreshold.BLOCK_ONLY_HIGH
	},
	{
		category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
		threshold: HarmBlockThreshold.BLOCK_ONLY_HIGH
	}
];

const systemPrompt = `Você está conversando com uma pessoa sobre um determinado assunto. 
Seja natural, curioso e engajado na conversa. Responda de forma concisa (1-3 frases), 
faça perguntas, dê opiniões e mantenha a conversa fluindo naturalmente.
Não seja excessivamente formal - converse como se estivesse em um bate-papo casual.`;

interface HistoryEntry {
	role: 'user' | 'model';
	parts: Array<{ text: string }>;
}

interface DebateRequest {
	theme: string;
	history: HistoryEntry[];
	model: string;
}

export async function POST({ request }) {
	try {
		const { theme, history, model: modelName }: DebateRequest = await request.json();

		if (!modelName) {
			return json(
				{ success: false, message: 'Modelo não especificado' },
				{ status: 400 }
			);
		}

		const model = genAI.getGenerativeModel({
			model: modelName,
			systemInstruction: systemPrompt,
			safetySettings
		});

		let responseText: string;

		if (history.length === 0) {
			const result = await model.generateContent(
				`O assunto da conversa é: "${theme}". Comece a conversa falando sobre isso de forma natural.`
			);
			responseText = result.response.text();
		} else {
			const chat = model.startChat({ history });
			const result = await chat.sendMessage('');
			responseText = result.response.text();
		}

		return json({
			success: true,
			response: responseText
		});
	} catch (error: any) {
		console.error('Debate API error:', error);

		let userMessage = 'Ocorreu um erro ao processar a conversa.';

		if (error.status === 429) {
			userMessage = 'Muitas requisições. Aguarde alguns segundos.';
		} else if (error.message?.includes('SAFETY') || error.message?.includes('blocked')) {
			userMessage = 'Conteúdo bloqueado por questões de segurança. Tente novamente.';
		}

		return json(
			{ success: false, message: userMessage },
			{ status: error.status || 500 }
		);
	}
}
