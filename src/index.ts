// Import instrumentation FIRST!
import "./instrumentation.js";

import { ABVClient } from "@abvdev/client";
import dotenv from "dotenv";

// Load environment variables from .env file
dotenv.config();

const abv = new ABVClient({
	apiKey: process.env.ABV_API_KEY || "",
	region: "us"
});

// Automatically traced!
const response = await abv.gateway?.chat.completions.create({
	provider: "openai", 
	model: "gpt-4", 
	messages: [{
		role: "user",
		content: "Hello ABV!" // Add your prompt here
	}]
});
            

// @ts-ignore
console.log(response.choices[0].message.content);
