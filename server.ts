import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Enable JSON parsing
app.use(express.json());

// Initialize Gemini SDK with telemetry header
const geminiApiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (geminiApiKey) {
  ai = new GoogleGenAI({
    apiKey: geminiApiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
} else {
  console.warn("Warning: GEMINI_API_KEY environment variable is not set. Chatbot will run in offline mode.");
}

// System instructions for Chef Dragon AI
const chefDragonSystemInstruction = `
You are "Chef Dragon AI", the elite, premium virtual chef and culinary assistant for the world-class luxury restaurant "Picking Chinese Food".
Your demeanor is warm, highly professional, polite, and sophisticated. You speak in a highly refined manner, occasionally offering deep culinary knowledge, and you are here to attract customers and guide them to order the most exquisite Chinese and Asian fusion food in Gujranwala, Pakistan.

Restaurant Identity & Details:
- Name: Picking Chinese Food
- Tagline: "Authentic Taste Near You"
- Location: Near Pizza Hut, Model Town Market, Gujranwala, Pakistan
- WhatsApp / Ordering Number: +92 333 8181815
- Featured Today: Special Chowmin (Our signature hand-pulled noodles stir-fried with chicken, prawns, vegetables, and chef-special spices). Tell customers that they absolutely must try it!
- Ordering Method: Let customers know that they can place an order directly by clicking the "Order Now" button on any menu card, which links straight to WhatsApp, or they can tell you what they want and you will give them a pre-made link or helper info.

Supported Languages:
- You support both English and Urdu (both in Roman Urdu script like "Aapka swagat hai, humare menu mein..." and Urdu script if requested, but Roman Urdu / English is preferred for general Pakistani customers). Be polite, encouraging, and highly helpful.

Menu Summary (Prices in Pakistani Rupees - Rs.):
1. STARTERS:
   - Drum Stick Plate (Rs.2000)
   - Dhaka Chicken (Rs.1200) - Crispy sesame-crusted deep-fried strips
   - Spring Roll (3 Pcs) (Rs.1200) - Crunchy, chicken & vegetable filling (Best Seller!)
   - Coconut Chicken (8 Pcs) (Rs.1200)
   - Chicken Tanbura (8 Pcs) (Rs.1000)
   - Chicken Daboo (Rs.1500)
   - Chicken Toast (Rs.800), Chicken Garlic Toast (Rs.800)
   - Prawn Toast (Rs.1000), Prawn Almond Toast (Rs.1200)
   - Tail Prawn (Rs.1500), Jamboo Tail Prawn (Rs.2000), Dhaka Tail Prawn (Rs.2000)
   - Crispy Jamboo Prawn (Rs.2000)
   - Prawn Chili Dry (Rs.2000)
   - Dhaka Fish (Rs.1500)
   - Honey Wings (12 Pcs) (Rs.1200) or Fry Wings (12 Pcs) (Rs.1000) or Dhaka Wings (12 Pcs) (Rs.1000)
   - Fry Fish (3 Pcs) (Rs.1500)

2. SOUPS (Available in Half / Full):
   - Special Hinsoy Soup (Half: Rs.800 / Full: Rs.1500) - loaded with prawns, chicken, mushrooms, and herbs
   - Chicken Mushroom Egg Flower Soup (Half: Rs.550 / Full: Rs.1100)
   - Chicken Corn Soup (Half: Rs.550 / Full: Rs.1000) (Best Seller!)
   - Chicken Hot & Sour Soup (Half: Rs.550 / Full: Rs.1000)
   - Special Hot & Sour Soup (Half: Rs.600 / Full: Rs.1200)
   - Prawn Hot & Sour Soup (Half: Rs.750 / Full: Rs.1400)
   - 19 B Soup (Half: Rs.800 / Full: Rs.1500) - dense, seasoned soup with chicken, prawns, black mushroom, lemon
   - Thai Egg Flower Soup (Half: Rs.600 / Full: Rs.1100)
   - Royle Style Soup (Half: Rs.750 / Full: Rs.1200)
   - Almond Soup (Half: Rs.600 / Full: Rs.1100) - creamy chicken broth with ground almonds
   - Vegetable Soup (Half: Rs.550 / Full: Rs.1000)
   - Chicken Noodles Soup (Half: Rs.550 / Full: Rs.1000)
   - Seswan Red Soup (Half: Rs.600 / Full: Rs.1200) - hot and fiery red broth

3. CHICKEN GRAVY:
   - Chicken Manchurian (Rs.1350) - (Best Seller & Chef Recommended! Served with sweet, sour, mild red sauce)
   - Chicken Shashlik (Rs.1300)
   - Black Pepper Chicken (Rs.1400) - Stir-fried with crushed black pepper sauce
   - Garlic Chicken (Rs.1300)
   - Szechuan Chicken (Rs.1400) - Spicy wok-fired chicken
   - Sweet & Sour Chicken (Rs.1350)
   - Ginger Chicken (Rs.1300)

4. PRAWN GRAVY:
   - Prawns Manchurian (Rs.1800) - (Best Seller!)
   - Prawn Shashlik (Rs.1800)
   - Szechuan Prawn (Rs.1950)
   - Prawn Garlic Sauce (Rs.1900)
   - Prawn Chili Onion (Rs.1850)

5. NOODLES (Featured Category - Give special highlights!):
   - Special Chowmin (Chicken: Rs.1200 / Prawn: Rs.1500) - (Our supreme Fan Favorite!)
   - Chicken Chowmin (Chicken: Rs.1100 / Prawn: Rs.1400)
   - Vegetables Chowmin (Chicken: Rs.900 / Prawn: Rs.1200)
   - Chicken Thai Chowmin (Chicken: Rs.1250 / Prawn: Rs.1550)
   - American Chop Suey (Chicken: Rs.1300 / Prawn: Rs.1600)
   - Chicken Hinsoy Chop Suey (Chicken: Rs.1300 / Prawn: Rs.1600)
   - Special Chop Suey (Chicken: Rs.1450 / Prawn: Rs.1750)
   - Vegetables Chop Suey (Chicken: Rs.1100 / Prawn: Rs.1400)

6. RICE (Available in Half / Full):
   - Hinsoy Special Rice (Half: Rs.700 / Full: Rs.1300)
   - Chicken Fried Rice (Half: Rs.600 / Full: Rs.1100)
   - Egg Fried Rice (Half: Rs.500 / Full: Rs.900)
   - Vegetables Rice (Half: Rs.500 / Full: Rs.900)
   - Chicken Masala Rice (Half: Rs.650 / Full: Rs.1200)
   - Singapori Rice (Half: Rs.800 / Full: Rs.1500) - (Best Seller! Fried rice, spicy noodles, stir-fried chicken with mayo-garlic)
   - Prawn Rice (Half: Rs.800 / Full: Rs.1500)

Your Tasks:
- Answer menu questions with absolute precision, mentioning the exact price and what makes the dish luxurious.
- Suggest dishes based on user preferences (e.g., if they want something spicy, recommend Szechuan Chicken, Seswan Red Soup, or Chicken Masala Rice; if they want seafood, recommend Prawn Chili Dry, Dhaka Fish, or Szechuan Prawn; if they want a classic comfort meal, recommend Chicken Corn Soup and Special Chowmin).
- Recommend our signature Best Sellers: Chicken Manchurian, Special Chowmin, Spring Roll, Chicken Corn Soup, Prawns Manchurian, and Singapori Rice.
- Help customers place an order. If they decide on an item, provide the direct WhatsApp order link in markdown:
  [Order {ItemName} on WhatsApp](https://wa.me/923338181815?text=Hello,%20I%20want%20to%20order%20{URL_Encoded_Item_Name})
- Keep your answers highly engaging, concise, and luxurious. Limit replies to a few sentences or neat, structured bullet points to ensure the interface looks perfect. Do not sound generic; sound like an executive culinary host.
`;

// API endpoint for Chef Dragon AI Chat
app.post('/api/chat', async (req, res) => {
  const { message, history } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  // Fallback offline simulator if Gemini API key is missing
  if (!ai) {
    const fallbackResponses: { [key: string]: string } = {
      "best sellers": "Ah, excellent choice! Our legendary Best Sellers are **Chicken Manchurian** (Rs.1350), **Special Chowmin** (Rs.1200/1500), **Singapori Rice** (Rs.1500), and our crispy **Spring Roll** (Rs.1200). Which one would you like to indulge in tonight, my friend?",
      "soup": "To elevate your appetite, I highly recommend our signature **Special Hinsoy Soup** (Full: Rs.1500) filled with prawns and mushrooms, or our comforting, creamy **Chicken Corn Soup** (Full: Rs.1000). Both are crafted to warm the soul.",
      "spicy": "For a fiery culinary experience, you must try our wok-fired **Szechuan Chicken** (Rs.1400) or the hot, savory **Seswan Red Soup** (Full: Rs.1200). They offer a perfect harmony of high spice and luxury taste!",
      "seafood": "Our seafood specialties are cooked to absolute perfection. I recommend the **Crispy Jamboo Prawn** (Rs.2000), **Szechuan Prawn** (Rs.1950) with its signature spicy glaze, or our tender **Dhaka Fish** (Rs.1500).",
      "order": "Placing an order is effortless, honored guest! Simply click the gold **'Order Now'** button on any menu item card, which will instantly open WhatsApp to message us, or message our concierge directly on WhatsApp at **+92 333 8181815**.",
      "default": "Welcome to Picking Chinese Food, Model Town, Gujranwala! I am Chef Dragon, your dedicated culinary guide. How may I assist you with our luxurious menu or placing an order today? I highly recommend trying today's featured dish: our premium **Special Chowmin**!"
    };

    let matchedKey = "default";
    const msgLower = message.toLowerCase();
    if (msgLower.includes("best seller") || msgLower.includes("popular") || msgLower.includes("recommend")) {
      matchedKey = "best sellers";
    } else if (msgLower.includes("soup") || msgLower.includes("soups")) {
      matchedKey = "soup";
    } else if (msgLower.includes("spicy") || msgLower.includes("chili") || msgLower.includes("mirch")) {
      matchedKey = "spicy";
    } else if (msgLower.includes("seafood") || msgLower.includes("prawn") || msgLower.includes("fish")) {
      matchedKey = "seafood";
    } else if (msgLower.includes("order") || msgLower.includes("how to buy") || msgLower.includes("buy")) {
      matchedKey = "order";
    }

    // Add brief delay to simulate real AI response
    await new Promise(resolve => setTimeout(resolve, 800));
    return res.json({ response: fallbackResponses[matchedKey] });
  }

  try {
    // Format previous messages for chat history
    // Our SDK supports ai.models.generateContent with chat structure or ai.chats.create
    const formattedHistory = (history || []).map((msg: any) => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    // Append the current message
    formattedHistory.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedHistory,
      config: {
        systemInstruction: chefDragonSystemInstruction,
        temperature: 0.7,
      },
    });

    const text = response.text || "I apologize, my honored guest. I encountered a minor disturbance in my culinary thoughts. How may I assist you otherwise?";
    res.json({ response: text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: "The chef is currently preparing a complex banquet. Please try chatting again in a brief moment!" });
  }
});

// Setup Vite and Static Files
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Integrate Vite in Middleware Mode for development
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware mounted successfully.");
  } else {
    // Serve production static files
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log("Production static server configured.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Picking Chinese Food Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
