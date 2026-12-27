'use client'
import React, { useActionState, useState } from 'react';
import {
  Mail
} from 'lucide-react';
import ActionNewsletter from '@/app/actions/action.newsletter';


const Mark: React.FC<{ children: React.ReactNode; color?: string }> = ({
  children,
  color = '#F5E900',
}) => (
  <span
    className="px-1"
    style={{
      backgroundImage: `linear-gradient(120deg, ${color} 0%, ${color} 100%)`,
      backgroundRepeat: 'no-repeat',
      backgroundSize: '100% 42%',
      backgroundPosition: '0 88%',
    }}
  >
    {children}
  </span>
);

import { type CreateEmailResponse } from 'resend';

type StateType =  {
    success: boolean;
    data: CreateEmailResponse;
    error?: undefined;
} | {
    success: boolean;
    error: unknown;
    data?: undefined;
} | null
export default function Newsletter() {



  // const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState("")
  const [state, formAction, isPending] = useActionState(
      async (prevState: StateType, formData: FormData) => {
        return await ActionNewsletter(formData);
      },
      null
    );

  return (

    <>

<section className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-2">
          <div className="relative bg-white border-2 border-[#14121A] rounded-2xl p-8 sm:p-12 text-center space-y-6 shadow-[8px_8px_0_#14121A]">
            <div className="w-12 h-12 bg-[#F5E900] text-[#14121A] rounded-full flex items-center justify-center mx-auto border-2 border-[#14121A]">
              <Mail size={20} />
            </div>

            <div className="space-y-2">
              <h2
                className="text-2xl sm:text-4xl tracking-tight text-[#FF3B30]"
                style={{ fontFamily: "var(--font-archivo-black), sans-serif" }}
              >
                Sign up for my <Mark color="#8FD3FF">newsletter</Mark>
              </h2>
              <p className="text-sm text-[#14121A]/60 max-w-md mx-auto">
                Actionable tips on content strategy, high-converting copywriting, and brand
                building delivered straight to your inbox.
              </p>
            </div>

            {state?.success ? (
              <div
                className="p-4 bg-[#14121A] text-white rounded-xl max-w-md mx-auto text-xs font-bold tracking-widest uppercase"
                style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
              >
                You&apos;re on the list &mdash; thank you.
              </div>
            ) : (
              <form
                action={formAction}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-2"
              >
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  name='email'
                  disabled={ isPending}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-5 py-3.5 rounded-full border-2 border-[#14121A]/20 text-sm focus:outline-none focus:border-[#14121A] transition-colors"
                />
                <button
                  type="submit"
                  className="px-8 py-3.5 bg-[#14121A] text-white rounded-full text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#FF3B30] transition-colors whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>

        </section>
          </>
      )
}
