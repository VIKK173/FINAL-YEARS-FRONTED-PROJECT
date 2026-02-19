# 📱 SMS Notification Setup Guide

## **Current Status:**
✅ SMS functionality has been added to your contact form
✅ When someone fills the contact form, you'll receive an SMS on your phone

## **Setup Required:**

### **1. Get Twilio Account:**
1. Sign up at [twilio.com](https://www.twilio.com)
2. Get a free trial account (you get $15 credit)

### **2. Get Twilio Credentials:**
1. Go to Twilio Console → Settings → API Keys
2. Copy your **Account SID** and **Auth Token**

### **3. Get a Twilio Phone Number:**
1. In Twilio Console → Phone Numbers → Buy a Number
2. Get a phone number (free trial includes one)

### **4. Update Configuration:**
Open the `.env` file and replace the placeholder values:

```env
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxx  # Replace with your Account SID
TWILIO_AUTH_TOKEN=your_auth_token_here              # Replace with your Auth Token  
TWILIO_PHONE_NUMBER=+1234567890                    # Replace with your Twilio number
YOUR_PHONE_NUMBER=+919153167088                    # Your phone number (already set)
```

### **5. Restart Server:**
After updating the `.env` file, restart your server:
```bash
node server.js
```

## **How It Works:**
1. User fills contact form on your website
2. Form data is validated and processed
3. SMS is sent to your phone with:
   - Customer name and email
   - Phone number (if provided)
   - Service type requested
   - Message content
   - Timestamp

## **Sample SMS Message:**
```
📞 New Contact Form Submission:

Name: John Doe
Email: john@example.com
Phone: +1234567890
Service: plumbing
Message: I need help with a leaky faucet

Time: 2/9/2026, 9:30:00 PM
```

## **Cost:**
- Free trial: $15 credit (sends ~150 SMS messages in India)
- After trial: ~$0.08 per SMS to India
- Very affordable for business use

## **Alternative (Free Option):**
If you don't want to use Twilio, I can set up:
- Email notifications instead
- WhatsApp notifications (using WhatsApp API)
- Telegram notifications (free)

## **Testing:**
1. Set up your Twilio account
2. Update `.env` file with your credentials
3. Restart the server
4. Fill out the contact form on your website
5. Check your phone for the SMS notification

The contact form will work even without SMS setup, but you won't receive phone notifications.
