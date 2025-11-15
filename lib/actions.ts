'use server';

import { z } from 'zod';
import { 
    ContactFormSchema, 
    InvestorFormSchema, 
} from './schemas';
import { addDoc, collection, getFirestore } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';
import { PREMIUM_MEMBERSHIP } from './services';


type FormSubmissionResult = {
    success: boolean;
    error?: string;
};

// This function simulates sending an email. In a real application, you'd use a service like Resend, Nodemailer, or SendGrid.
async function sendAdminEmail(subject: string, body: string): Promise<void> {
    console.log('--- SIMULATING EMAIL SEND ---');
    console.log('Subject:', subject);
    console.log('Body:', body);
    console.log('-----------------------------');
    return Promise.resolve();
}

async function saveToFirestore(collectionName: string, data: any) {
    const { firestore } = initializeFirebase();
    const docData = { ...data, submittedAt: new Date().toISOString() };
    await addDoc(collection(firestore, collectionName), docData);
}

export async function submitContactForm(data: z.infer<typeof ContactFormSchema>): Promise<FormSubmissionResult> {
    const result = ContactFormSchema.safeParse(data);
    if (!result.success) {
        return { success: false, error: 'Invalid data provided.' };
    }

    try {
        const { name, email, serviceType, message } = result.data;
        
        await saveToFirestore('contactSubmissions', result.data);

        const subject = `New Contact Form Submission: ${serviceType}`;
        const body = `Name: ${name}\nEmail: ${email}\nService Type: ${serviceType}\n\nMessage:\n${message}`;
        await sendAdminEmail(subject, body);

        return { success: true };
    } catch (error) {
        console.error('Error submitting contact form:', error);
        return { success: false, error: 'Failed to send message. Please try again later.' };
    }
}

export async function submitInvestorForm(data: z.infer<typeof InvestorFormSchema>): Promise<FormSubmissionResult> {
    const result = InvestorFormSchema.safeParse(data);
    if (!result.success) {
        return { success: false, error: 'Invalid data provided.' };
    }

    try {
        const { name, email, company, message } = result.data;

        await saveToFirestore('investorSubmissions', result.data);

        const subject = `New Investor Inquiry from ${name}`;
        const body = `Name: ${name}\nEmail: ${email}\nCompany: ${company || 'N/A'}\n\nMessage:\n${message}`;
        await sendAdminEmail(subject, body);

        return { success: true };
    } catch (error) {
        console.error('Error submitting investor form:', error);
        return { success: false, error: 'Failed to send inquiry. Please try again later.' };
    }
}


// --- PAYPAL ACTIONS ---

const PAYPAL_API_BASE = process.env.PAYPAL_API_BASE || 'https://api-m.sandbox.paypal.com';

// Generates an OAuth 2.0 access token for authenticating with PayPal REST APIs.
async function generateAccessToken() {
    if (!process.env.PAYPAL_CLIENT_ID || !process.env.PAYPAL_CLIENT_SECRET) {
        throw new Error("MISSING_PAYPAL_API_CREDENTIALS");
    }
    const auth = Buffer.from(
      `${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`
    ).toString('base64');
  
    const response = await fetch(`${PAYPAL_API_BASE}/v1/oauth2/token`, {
      method: 'POST',
      body: 'grant_type=client_credentials',
      headers: {
        Authorization: `Basic ${auth}`,
      },
    });
  
    const data = await response.json();
    return data.access_token;
}

// Creates an order with PayPal.
export async function createOrder(): Promise<string> {
    const accessToken = await generateAccessToken();
    const url = `${PAYPAL_API_BASE}/v2/checkout/orders`;

    const payload = {
        intent: 'CAPTURE',
        purchase_units: [
            {
                amount: {
                    currency_code: 'USD',
                    value: PREMIUM_MEMBERSHIP.price.toString(),
                },
                description: "Flarebytes Premium Membership",
            },
        ],
    };

    const response = await fetch(url, {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
        },
        method: 'POST',
        body: JSON.stringify(payload),
    });

    const jsonResponse = await response.json();
    if (response.status !== 201) {
        console.error("PayPal API Error:", jsonResponse);
        throw new Error('Failed to create PayPal order. Status: ' + response.status);
    }

    return jsonResponse.id;
}


// Captures a payment for an order.
export async function captureOrder(orderID: string): Promise<any> {
    const accessToken = await generateAccessToken();
    const url = `${PAYPAL_API_BASE}/v2/checkout/orders/${orderID}/capture`;

    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
        },
    });
    
    const jsonResponse = await response.json();

    if (response.status !== 201) {
        console.error("PayPal API Capture Error:", jsonResponse);
        throw new Error('Failed to capture PayPal order. Status: ' + response.status);
    }
    
    await saveToFirestore('premiumPurchases', {
        orderId: orderID,
        payerEmail: jsonResponse.payer.email_address,
        amount: jsonResponse.purchase_units[0].payments.captures[0].amount.value,
        currency: jsonResponse.purchase_units[0].payments.captures[0].amount.currency_code,
        status: jsonResponse.status
    });
    
    await sendAdminEmail(
        `New Premium Membership Purchase!`, 
        `User with email ${jsonResponse.payer.email_address} has successfully purchased the Premium Membership.`
    );


    return jsonResponse;
}
