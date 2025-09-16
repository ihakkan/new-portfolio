'use client';

import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useOnScreen } from '@/hooks/use-on-screen';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { sendEmail } from '@/app/actions/send-email';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref);
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    
    const result = await sendEmail(values);

    if (result.success) {
        toast({
            title: 'Message Sent!',
            description: "Thanks for reaching out. I'll get back to you soon.",
        });
        form.reset();
    } else {
        toast({
            title: 'Error Sending Message',
            description: result.error || 'Something went wrong. Please try again.',
            variant: 'destructive',
        });
    }

    setIsSubmitting(false);
  }

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div
        ref={ref}
        className={cn(
          'section-container text-center transition-all duration-700 ease-in-out',
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        )}
      >
        <h2 className="text-3xl sm:text-4xl font-headline font-bold mb-4">
          <span className="text-accent glow-sm">06.</span> Get In Touch
        </h2>
        <p className="max-w-2xl mx-auto text-muted-foreground mb-12 text-base md:text-lg">
          Have a project in mind, want to collaborate, or just want to say hi? My inbox is always open.
        </p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-xl mx-auto space-y-8 text-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-muted-foreground">Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Your Name" {...field} className="bg-secondary focus-visible:ring-accent focus-visible:ring-offset-background" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-muted-foreground">Email</FormLabel>
                    <FormControl>
                      <Input placeholder="Your Email" {...field} className="bg-secondary focus-visible:ring-accent focus-visible:ring-offset-background" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-muted-foreground">Message</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Your message..." {...field} className="bg-secondary min-h-[150px] focus-visible:ring-accent focus-visible:ring-offset-background" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="text-center">
                <Button 
                    type="submit" 
                    size="lg"
                    className="group bg-primary text-primary-foreground rounded-md font-medium transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/30 w-full sm:w-auto"
                    disabled={isSubmitting}
                >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <Send className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}