import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
  Hr,
  Button,
} from "@react-email/components";
import * as React from "react";

interface NewsletterEmailProps {
  email: string;
  date?: string;
}

export const NewsletterEmail = ({
  email = "alex@example.com",
  date = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }),
}: NewsletterEmailProps) => {
  return (
    <Html>
      <Head />
      <Preview>🎉 New subscriber alert: {email}</Preview>
      <Body style={main}>
        <Container style={container}>
          {/* Top Folder Tag Badge */}
          <div style={tagBadge}>📬 NEW SUBSCRIBER</div>

          {/* Card Body */}
          <Section style={card}>
            <Heading style={heading}>Newsletter Signup!</Heading>
            <Text style={metaText}>Joined on {date}</Text>

            <Hr style={divider} />

            <Text style={messageText}>
              Someone just filled out the newsletter subscription form on your site and would like to be added to your mailing list.
            </Text>

            {/* Subscriber Email Container */}
            <Text style={label}>SUBSCRIBER EMAIL</Text>
            <Section style={emailBox}>
              <Text style={emailValue}>{email}</Text>
            </Section>

            {/* Quick Action Button */}
            <Section style={btnContainer}>
              <Button
                style={buttonStyle}
                href={`mailto:${email}?subject=Welcome%20to%20the%20newsletter!`}
              >
                SAY HELLO & WELCOME →
              </Button>
            </Section>
          </Section>

          <Text style={footerText}>
            Sent via website newsletter form •
          </Text>
        </Container>
      </Body>
    </Html>
  );
};

export default NewsletterEmail;

// ─── Neubrutalist Inline Styles ────────────────────────────────────────────────
const main: React.CSSProperties = {
  backgroundColor: "#FFFDF5",
  fontFamily: "'Courier New', Courier, monospace, sans-serif",
  padding: "40px 10px",
};

const container: React.CSSProperties = {
  margin: "0 auto",
  maxWidth: "560px",
};

const tagBadge: React.CSSProperties = {
  display: "inline-block",
  backgroundColor: "#8FD3FF", // Sky Blue accent
  border: "2px solid #14121A",
  borderRadius: "4px 4px 0 0",
  padding: "4px 12px",
  fontSize: "11px",
  fontWeight: "bold",
  letterSpacing: "0.12em",
  color: "#14121A",
  boxShadow: "3px 3px 0px #14121A",
  marginBottom: "-2px", // Connects badge seamlessly with card top
};

const card: React.CSSProperties = {
  backgroundColor: "#FFFFFF",
  border: "3px solid #14121A",
  borderRadius: "0px 12px 12px 12px",
  boxShadow: "6px 6px 0px #14121A",
  padding: "32px",
};

const heading: React.CSSProperties = {
  fontSize: "24px",
  fontWeight: "900",
  color: "#14121A",
  margin: "0 0 4px 0",
  fontFamily: "Arial, Helvetica, sans-serif",
  textTransform: "uppercase",
};

const metaText: React.CSSProperties = {
  fontSize: "12px",
  color: "#14121A",
  opacity: 0.6,
  margin: "0 0 16px 0",
};

const divider: React.CSSProperties = {
  borderColor: "#14121A",
  borderWidth: "1px",
  margin: "16px 0 20px 0",
};

const messageText: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: "1.6",
  color: "#14121A",
  margin: "0 0 16px 0",
};

const label: React.CSSProperties = {
  fontSize: "10px",
  fontWeight: "bold",
  color: "#2E4BFF", // Plum / Blue accent label
  letterSpacing: "0.15em",
  margin: "12px 0 4px 0",
  textTransform: "uppercase",
};

const emailBox: React.CSSProperties = {
  backgroundColor: "#FFFDF5",
  border: "2px solid #14121A",
  borderRadius: "8px",
  padding: "16px",
  marginTop: "4px",
  boxShadow: "3px 3px 0px #F5E900", // Yellow offset shadow
};

const emailValue: React.CSSProperties = {
  fontSize: "16px",
  fontWeight: "bold",
  color: "#14121A",
  margin: "0",
  wordBreak: "break-all",
};

const btnContainer: React.CSSProperties = {
  marginTop: "28px",
  textAlign: "center",
};

const buttonStyle: React.CSSProperties = {
  backgroundColor: "#FF3B30", // Coral button accent
  color: "#FFFFFF",
  border: "2px solid #14121A",
  borderRadius: "6px",
  padding: "12px 24px",
  fontWeight: "bold",
  fontSize: "12px",
  letterSpacing: "0.1em",
  boxShadow: "4px 4px 0px #14121A",
  textDecoration: "none",
  display: "inline-block",
};

const footerText: React.CSSProperties = {
  fontSize: "11px",
  color: "rgba(20, 18, 26, 0.5)",
  textAlign: "center",
  marginTop: "24px",
};
