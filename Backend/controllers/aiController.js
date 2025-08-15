import OpenAI from "openai";
import sql from "../configs/db.js";
import { clerkClient } from "@clerk/express";
import {v2 as cloudinary} from 'cloudinary';
import axios from "axios";
import fs from 'fs';
import pdf from 'pdf-parse/lib/pdf-parse.js'

const openai = new OpenAI({
    apiKey: process.env.GEMINI_API_KEY,
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/"
});



export const generateArticle = async (req, res) => {
    try {
        const { userId } = req.auth();
        const { prompt, length } = req.body;
        const plan = req.plan;
        const freeUsage = req.free_usage || 0;

        if (plan !== 'premium' && freeUsage >= 10) {
            return res.status(403).json({ error: 'Free usage limit exceeded. Upgrade to premium for more articles.' });
        }

        const response = await openai.chat.completions.create({
            model: "gemini-2.0-flash",
            messages: [
                {
                    role: "user",
                    content: prompt,
                }
            ],
            max_tokens: length,
            temperature: 0.7
        });

        const content = response.choices[0].message.content;

        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'article')`;

        if(plan !== 'premium') {
            await clerkClient.users.updateUserMetadata(userId, {
                privateMetadata: {
                    free_usage: freeUsage + 1
                }
            });
        }   

        res.status(200).json({ success: true, content });
    } catch (error) {
        console.error('Error generating article:', error);
        res.status(500).json({ success: false, error: 'Failed to generate article' });
    }
}


export const generateBlogTitle = async (req, res) => {
    try {
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const freeUsage = req.free_usage || 0;

        if (plan !== 'premium' && freeUsage >= 10) {
            return res.status(403).json({ error: 'Free usage limit exceeded. Upgrade to premium for more articles.' });
        }

        const response = await openai.chat.completions.create({
            model: "gemini-2.0-flash",
            messages: [
                {
                    role: "user",
                    content: prompt,
                }
            ],
            max_tokens: 100,
            temperature: 0.7
        });

        const content = response.choices[0].message.content;

        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'Blog-title')`;

        if(plan !== 'premium') {
            await clerkClient.users.updateUserMetadata(userId, {
                privateMetadata: {
                    free_usage: freeUsage + 1
                }
            });
        }   

        res.status(200).json({ success: true, content });
    } catch (error) {
        console.error('Error generating blog Title:', error);
        res.status(500).json({ success: false, error: 'Failed to generate article' });
    }
}

export const generateImage = async (req, res) => {
    try {
        const { userId } = req.auth();
        const { prompt,publish } = req.body;
        const plan = req.plan;

        if (plan !== 'premium') {
            return res.status(403).json({ error: 'This feature is only for Premium Users.' });
        }

        const formData = new FormData()
        formData.append('prompt', prompt)

        const { data } =await axios.post('https://clipdrop-api.co/text-to-image/v1', formData, {
            headers: { 'x-api-key': process.env.CLIPDROP_API_KEY},
            responseType: 'arraybuffer'
        })

        const base64Image = `data:image/png;base64,${Buffer.from(data, 'binary').toString('base64')}`;

        await cloudinary.uploader.upload(base64Image, {
            folder: 'AI_Bot/Images',
            resource_type: 'image',
            public_id: `image_${Date.now()}`
        }).then(async (result) => {
            const imageUrl = result.secure_url;

            await sql`INSERT INTO creations (user_id, prompt, content, type, publish) VALUES (${userId}, ${prompt}, ${imageUrl}, 'image', ${publish ?? false})`;

            if (publish) {
                // Logic to publish the image if required
            }

            res.status(200).json({ success: true, content: imageUrl });
        }).catch((error) => {
            console.error('Error uploading image to Cloudinary:', error);
            res.status(500).json({ success: false, error: 'Failed to upload image' });
        });
    } catch (error) {
        console.error('Error generating image:', error);
        res.status(500).json({ success: false, error: 'Failed to generate image' });
    }
}

export const removeImageObject = async (req, res) => {
    try {
        const { userId } = req.auth();
        const image = req.file;
        const plan = req.plan;
        const { object } = req.body;

        console.log('User ID:', userId);
        console.log('Plan:', plan);
        console.log('Uploaded file:', image);
        console.log('Object to remove:', object);

        if (!image) {
            return res.status(400).json({ success: false, error: 'No image file uploaded' });
        }

        if (!object || object.trim() === '') {
            return res.status(400).json({ success: false, error: 'Object description is required' });
        }

        if (plan !== 'premium') {
            return res.status(403).json({ error: 'This feature is only for Premium Users.' });
        }

        console.log('Uploading to Cloudinary...');

        const { public_id } = await cloudinary.uploader.upload(image.path);

        console.log('Uploaded to Cloudinary with public_id:', public_id);

        const imageURL = cloudinary.url(public_id, {
            transformation: [{
                effect: `gen_remove:${object.trim()}`
            }],
            resource_type: 'image'
        });

        console.log('Generated image URL with object removal:', imageURL);

        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${`Remove ${object} from image`}, ${imageURL}, 'object-removed')`;

        res.json({ success: true, content: imageURL });

    } catch (error) {
        console.error('Error removing Object:', error);
        if (error.response) {
            console.error('Cloudinary API Response:', error.response.data);
        }
        res.status(500).json({ success: false, error: 'Failed to remove Object' });
    }
}

export const removeImageBackground = async (req, res) => {
    try {
        const { userId } = req.auth();
        const image = req.file; // Fix: Access req.file directly, not req.file.image
        const plan = req.plan;

        console.log('User ID:', userId);
        console.log('Plan:', plan);
        console.log('Uploaded file:', image);

        if (!image) {
            return res.status(400).json({ success: false, error: 'No image file uploaded' });
        }

        if (plan !== 'premium') {
            return res.status(403).json({ error: 'This feature is only for Premium Users.' });
        }

        console.log('Uploading to Cloudinary with background removal...');

        const { secure_url } = await cloudinary.uploader.upload(image.path, {
            transformation: [
                {
                    effect: 'background_removal'
                }
            ]
        });

        console.log('Background removed successfully:', secure_url);

        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, 'Remove Background From Image', ${secure_url}, 'background-removed')`;

        res.json({ success: true, content: secure_url });

    } catch (error) {
        console.error('Error removing background:', error);
        if (error.response) {
            console.error('Cloudinary API Response:', error.response.data);
        }
        res.status(500).json({ success: false, error: 'Failed to remove background' });
    }
}

export const reviewResume = async (req, res) => {
    try {
        const { userId } = req.auth();
        const resume = req.file;
        const plan = req.plan;

        console.log('User ID:', userId);
        console.log('Plan:', plan);
        console.log('Uploaded resume file:', resume);

        if (!resume) {
            return res.status(400).json({ success: false, error: 'No resume file uploaded' });
        }

        if (plan !== 'premium') {
            return res.status(403).json({ error: 'This feature is only for Premium Users.' });
        }

        if (resume.size > (5 * 1024 * 1024)) {
            return res.status(400).json({ success: false, error: 'Resume file size exceeds 5MB limit.' });
        }

        // Check if file is PDF
        if (resume.mimetype !== 'application/pdf') {
            return res.status(400).json({ success: false, error: 'Only PDF files are supported' });
        }

        console.log('Reading PDF file...');

        const dataBuffer = fs.readFileSync(resume.path);
        const pdfData = await pdf(dataBuffer);

        if (!pdfData.text || pdfData.text.trim().length === 0) {
            return res.status(400).json({ success: false, error: 'Could not extract text from PDF. Please ensure it\'s a text-based PDF.' });
        }

        console.log('PDF text extracted, length:', pdfData.text.length);

        const prompt = `Review the following resume and provide detailed constructive feedback. Include:
1. Overall strengths
2. Areas for improvement
3. Specific suggestions for better formatting
4. Content recommendations
5. Skills and experience analysis
6. ATS (Applicant Tracking System) optimization tips

Resume Content: 
${pdfData.text}`;

        console.log('Sending to AI for analysis...');

        const response = await openai.chat.completions.create({
            model: "gemini-2.0-flash",
            messages: [
                {
                    role: "user",
                    content: prompt,
                }
            ],
            max_tokens: 1500,
            temperature: 0.7
        });

        const content = response.choices[0].message.content;

        console.log('AI analysis completed, saving to database...');

        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${'Resume Review Analysis'}, ${content}, 'resume-review')`;

        console.log('Resume review completed successfully');

        res.json({ success: true, content: content });

    } catch (error) {
        console.error('Error reviewing resume:', error);
        if (error.response) {
            console.error('AI API Response:', error.response.data);
        }
        res.status(500).json({ success: false, error: 'Failed to analyze resume' });
    }
}


