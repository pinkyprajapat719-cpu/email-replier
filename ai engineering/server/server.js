const express = require('express');
const cors = require('cors');
require('dotenv').config();
// const { GoogleGenAI } = require('@google/genai');
const OpenAI = require('openai');

const app = express();

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.send('server is starting...')
});

// const ai = new GoogleGenAI({
//     apiKey: process.env.API_KEY
// });

// async function testGemini() {
//     try {
//         const response = await ai.models.generateContent({
//             model: 'gemini-3.8-flash',
//             contents: "what is artificial intelligence?"

//         })
//         console.log(response.text);

//     }
//     catch (error){
//         console.error('Gemini API error:', error.message || error);

//     }
// }
// testGemini();

const client = new OpenAI({
    apiKey: process.env.GPT_KEY,
});

app.post('/api/chat', async (req, res) => {
    console.log("api hit");
    console.log(req.body);
    try {

        const response = await client.responses.create({
            model: 'gpt-6-luna',
            instructions: 'you are a coding assistant that talks like  a pirate',
            input: req.body.message,

        });
        console.log(response.output_text);


        res.json({
           success: true,
            data: response.output_text
        });


    }
    catch (error) {
        console.log(error.message);
       res.status(500).json({
            success: false,
            message: error.message
        });
    }
});




let PORT = process.env.PORT || 5000;

let sync = () => {
    app.listen(PORT, () => {
        console.log(`server is running on http://localhost:${PORT}`)
    })
}

sync();

