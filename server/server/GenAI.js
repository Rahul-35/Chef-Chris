import { AzureOpenAI } from "openai";
import dotenv from "dotenv"

dotenv.config();

const endpoint = process.env.AZURE_ENDPOINT;
const deployment = process.env.AZURE_DEPLOYMENT;

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients. You don't need to use every ingredient they mention in your recipe. The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients. Format your response in markdown to make it easier to render to a web page
`

export default async function GenRecipe(ingredientsString) {

  const apiKey = process.env.AZURE_OPENAI_API_KEY;
  const apiVersion = "2024-04-01-preview";
  const options = { endpoint, apiKey, deployment, apiVersion, dangerouslyAllowBrowser: true }

  const client = new AzureOpenAI(options);
try{
  const response = await client.chat.completions.create({
    
            messages: [
                { role: "system", content: SYSTEM_PROMPT },
                { role: "user", content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!` },
            ],
            max_tokens: 1024,
        })
        return response.choices[0].message.content
    }
    catch (err) {
        console.error(err.message)
    }
}