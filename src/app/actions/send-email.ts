'use server';

import { Resend } from 'resend';
import * as z from 'zod';

const resend = new Resend(process.env.RESEND_API_KEY);

const contactFormSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  message: z.string(),
});

export async function sendEmail(formData: z.infer<typeof contactFormSchema>) {
    
    const parsedData = contactFormSchema.safeParse(formData);

    if(!parsedData.success) {
        return { success: false, error: 'Invalid data.' };
    }

    const { name, email, message } = parsedData.data;
    const toEmail = 'hakkanparbej@gmail.com';

    if (!process.env.RESEND_API_KEY) {
      console.log("RESEND_API_KEY is not set. Returning a mock success response.");
      console.log(`Email would be sent to ${toEmail} with the following data:`, {name, email, message});
       return { success: true };
    }

    try {
        const { data, error } = await resend.emails.send({
            from: 'HakkanOS Portfolio <onboarding@resend.dev>',
            to: [toEmail],
            subject: `New Message from ${name} via Portfolio`,
            reply_to: email,
            html: `
                <p>You have received a new message from your portfolio contact form.</p>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Message:</strong></p>
                <p>${message}</p>
            `,
        });

        if (error) {
            console.error('Resend error:', error);
            return { success: false, error: 'Failed to send email.' };
        }

        return { success: true, data };
    } catch (error) {
        console.error('Error sending email:', error);
        return { success: false, error: 'An unexpected error occurred.' };
    }
}