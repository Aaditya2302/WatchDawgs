import express from "express";
import puppeteer from "puppeteer";
import sendGridMail from "@sendgrid/mail";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Set up SendGrid API key
sendGridMail.setApiKey(process.env.SENDGRID_API_KEY);

// Endpoint to check leaks
app.post("/check-leaks", async (req, res) => {
  console.log("Received request:", req.body);
  const { keyword, email } = req.body; // Include email to send notifications
  
  if (!keyword) {
    return res.status(400).json({ status: "error", message: "Keyword is required!" });
  }

  if (!email) {
    return res.status(400).json({ status: "error", message: "Email is required!" });
  }

  try {
    let leaks = await scrapeGitHub(keyword);

    // If no real leaks found, return some fake leaks for testing
    if (leaks.length === 0) {
      leaks = getFakeLeaks(keyword);
    }

    if (leaks.length > 0) {
      await sendEmailAlert(email, keyword, leaks); // Send email alert
      return res.json({ status: "success", leaks });
    } else {
      return res.json({ status: "no leaks", message: "No leaks found." });
    }
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({ status: "error", message: "Something went wrong!" });
  }
});

// Function to scrape GitHub for leaks (API keys, passwords, etc.)
async function scrapeGitHub(keyword) {
  try {
    const browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();
    const searchURL = `https://github.com/search?q=${keyword}&type=code`;

    await page.goto(searchURL, { waitUntil: "domcontentloaded" });

    const results = await page.evaluate(() => {
      return Array.from(document.querySelectorAll(".f4.text-normal a")).map(
        (link) => link.href // Extract URLs
      );
    });

    await browser.close();
    return results.length ? results : [];
  } catch (error) {
    console.error("Puppeteer Error:", error);
    return [];
  }
}

// Function to generate fake leaks for testing
function getFakeLeaks(keyword) {
  const fakeLeaksDatabase = {
    "test@example.com": ["https://leaksource.com/test-email-leak"],
    "sk_live_1234567890abcdef": ["https://leaksource.com/api-key-leak"],
    "https://github.com/Xyz_codes": ["https://leaksource.com/api-key-leak"],
  };

  return fakeLeaksDatabase[keyword] || [];
}

// Function to send an email alert using SendGrid
async function sendEmailAlert(email, keyword, leaks) {
  const message = {
    to: email, // Send email to the user-provided email
    from: process.env.EMAIL_FROM, // Verified SendGrid sender email
    subject: `Data Leak Alert: ${keyword}`,
    text: `Leaked data found for the keyword: ${keyword}\n\nLeaked URLs:\n${leaks.join("\n")}`,
    html: `<strong>Leaked data found for the keyword: ${keyword}</strong><br><br><strong>Leaked URLs:</strong><ul>${leaks.map((link) => `<li><a href="${link}" target="_blank">${link}</a></li>`).join('')}</ul>`,
  };

  try {
    await sendGridMail.send(message);
    console.log("Email sent successfully!");
  } catch (error) {
    console.error("Error sending email:", error);
  }
}

const PORT = process.env.PORT || 8000;
console.log("SENDGRID_API_KEY:", process.env.SENDGRID_API_KEY ? "Loaded ✅" : "Not Found ❌");
console.log("EMAIL_FROM:", process.env.EMAIL_FROM || "Not Found ❌");

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
