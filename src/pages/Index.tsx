import { useEffect } from "react";

const pageHtml = `
  <section class="mx-auto max-w-3xl space-y-6">
    <h1 class="text-3xl font-bold tracking-tight sm:text-4xl">🎶 Fernando Aguero – Live in Sydney</h1>
    <h2 class="text-xl font-semibold">Frequently Asked Questions (FAQs)</h2>

    <div class="rounded-lg border bg-card p-6 shadow-sm space-y-4">
      <p><strong>📍 When and where is the show?</strong><br />Fernando Aguero will perform live on <strong>May 12</strong> at <strong>Metro Theatre, Sydney</strong>.</p>
      <hr />
      <p><strong>🎟 Where can I buy tickets?</strong><br />Tickets are available online. Visit <a class="text-primary underline" href="https://www.fernandoagueromusic.com" target="_blank" rel="noopener noreferrer">www.fernandoagueromusic.com</a> for direct links and updates.</p>
      <hr />
      <p><strong>🕖 What time do doors open?</strong><br />Doors usually open <strong>60 minutes before showtime</strong>. Please arrive early to avoid queues and secure good seating.</p>
      <hr />
      <p><strong>🎤 What time does the performance start?</strong><br />The show is scheduled to start promptly at the advertised time. Support acts (if any) will be announced closer to the date.</p>
      <hr />
      <p><strong>🪑 Is this a seated or standing show?</strong><br />This is a <strong>general admission show</strong>. Seating availability depends on the venue layout and is limited.</p>
      <hr />
      <p><strong>👶 Is the event all-ages?</strong><br />Please check the venue’s age policy before purchasing tickets. Metro Theatre policies apply.</p>
      <hr />
      <p><strong>📸 Can I take photos or videos during the show?</strong><br />Personal photos are usually allowed, but professional cameras, flash photography, and audio/video recording may be restricted. Please respect the artist and audience.</p>
      <hr />
      <p><strong>🎸 What kind of music will Fernando perform?</strong><br />Expect an intimate, acoustic-driven set featuring original songs, heartfelt vocals, and select covers.</p>
      <hr />
      <p><strong>👜 Is there a bag policy?</strong><br />Small bags are permitted, but all bags may be subject to inspection by venue security.</p>
      <hr />
      <p><strong>♿ Is the venue accessible?</strong><br />Yes. Metro Theatre offers accessibility options. Contact the venue directly for specific requirements or assistance.</p>
      <hr />
      <p><strong>🔄 What is the refund policy?</strong><br />Tickets are non-refundable unless the event is cancelled or rescheduled. In such cases, ticket holders will be notified.</p>
      <hr />
      <p><strong>📬 Who can I contact for more information?</strong><br />For show updates and announcements, visit <a class="text-primary underline" href="https://fernandofestival.showticks.com/events/" target="_blank" rel="noopener noreferrer">https://fernandofestival.showticks.com/events/</a> or follow Fernando Aguero on social media.</p>
    </div>

    <vapi-widget
      public-key="5ac1da31-bd39-4abf-b747-be6133e76120"
      assistant-id="ef7f7227-3037-4cfc-a227-6e556d6972d6"
      mode="voice"
      theme="light"
      base-bg-color="#ffffff"
      accent-color="#21b814"
      cta-button-color="#ffffff"
      cta-button-text-color="#000000"
      border-radius="large"
      size="full"
      position="bottom-left"
      title="Betty Bites"
      start-button-text="Click Here to Talk"
      end-button-text="End Call"
      cta-title="Click To Ask"
      chat-first-message="Hey, How can I help you today?"
      chat-placeholder="Type your message..."
      voice-show-transcript="true"
      consent-required="true"
      consent-title="Terms and conditions"
      consent-content="By clicking agree, and each time I interact with this AI agent, I consent to the recording, storage, and sharing of my communications with third-party service providers, as otherwise described in our Terms of Service."
      consent-storage-key="vapi_widget_consent"
    ></vapi-widget>
  </section>
`;

const Index = () => {
  useEffect(() => {
    const existingScript = document.querySelector(
      'script[src="https://unpkg.com/@vapi-ai/client-sdk-react/dist/embed/widget.umd.js"]',
    );

    if (existingScript) {
      return;
    }

    const script = document.createElement("script");
    script.src = "https://unpkg.com/@vapi-ai/client-sdk-react/dist/embed/widget.umd.js";
    script.async = true;
    script.type = "text/javascript";
    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return (
    <main
      className="min-h-screen bg-background px-4 py-10 text-foreground sm:px-6 lg:px-8"
      dangerouslySetInnerHTML={{ __html: pageHtml }}
    />
  );
};

export default Index;
