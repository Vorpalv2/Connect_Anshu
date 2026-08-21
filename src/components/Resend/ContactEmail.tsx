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

interface ContactEmailProps {
  name: string;
  email: string;
  subject?: string;
  message: string;
  date?: string;
}

export const ContactEmail = ({
  name,email,
  subject = "Project Inquiry",
  message,
  date = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }),
}: ContactEmailProps) => {
  return (
    <Html>
      <Head />
      <Preview>⚡ New Message from {name}</Preview>
      <Body style={main}>
        <Container style={container}>
          {/* Top Folder Tag Badge */}
          <div style={tagBadge}>⚡ INCOMING MESSAGE</div>

          {/* Card Body */}
          <Section style={card}>
            <Heading style={heading}>Contact Form Inquiry</Heading>
            <Text style={metaText}>Received on {date}</Text>

            <Hr style={divider} />

            {/* Sender Metadata */}
            <Section style={infoGroup}>
              <Text style={label}>SENDER</Text>
              <Text style={valueName}>{name}</Text>

              <Text style={label}>EMAIL</Text>
              <Text style={valueEmail}>{email}</Text>

              {subject && (
                <>
                  <Text style={label}>SUBJECT</Text>
                  <Text style={valueText}>{subject}</Text>
                </>
              )}
            </Section>

            {/* Message Box */}
            <Text style={label}>MESSAGE</Text>
            <Section style={messageBox}>
              <Text style={messageContent}>{message}</Text>
            </Section>

            {/* CTA Button */}
            <Section style={btnContainer}>
              <Button
                style={buttonStyle}
                href={`mailto:${email}?subject=Re: ${encodeURIComponent(
                  subject || "Inquiry"
                )}`}
              >
                REPLY TO {name.toUpperCase()} →
              </Button>
            </Section>
          </Section>

          <Text style={footerText}>
            Sent via website contact form • Powered by Resend
          </Text>
        </Container>
      </Body>
    </Html>
  );
};

export default ContactEmail;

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
  backgroundColor: "#F5E900", // Yellow / Lime accent
  border: "2px solid #14121A",
  borderRadius: "4px 4px 0 0",
  padding: "4px 12px",
  fontSize: "11px",
  fontWeight: "bold",
  letterSpacing: "0.12em",
  color: "#14121A",
  boxShadow: "3px 3px 0px #14121A",
  marginBottom: "-2px", // Connects badge with card top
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

const infoGroup: React.CSSProperties = {
  marginBottom: "16px",
};

const label: React.CSSProperties = {
  fontSize: "10px",
  fontWeight: "bold",
  color: "#FF3B30", // Coral Red accent
  letterSpacing: "0.15em",
  margin: "12px 0 2px 0",
  textTransform: "uppercase",
};

const valueName: React.CSSProperties = {
  fontSize: "18px",
  fontWeight: "bold",
  color: "#14121A",
  margin: "0 0 8px 0",
  fontFamily: "Arial, Helvetica, sans-serif",
};

const valueEmail: React.CSSProperties = {
  fontSize: "14px",
  fontWeight: "bold",
  color: "#2E4BFF", // Plum/Blue accent
  margin: "0 0 8px 0",
};

const valueText: React.CSSProperties = {
  fontSize: "14px",
  color: "#14121A",
  margin: "0 0 8px 0",
};

const messageBox: React.CSSProperties = {
  backgroundColor: "#FFFDF5",
  border: "2px solid #14121A",
  borderRadius: "8px",
  padding: "16px",
  marginTop: "6px",
  boxShadow: "3px 3px 0px #FF3B30", // Red offset shadow
};

const messageContent: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: "1.6",
  color: "#14121A",
  margin: "0",
  whiteSpace: "pre-wrap",
};

const btnContainer: React.CSSProperties = {
  marginTop: "28px",
  textAlign: "center",
};

const buttonStyle: React.CSSProperties = {
  backgroundColor: "#F5E900",
  color: "#14121A",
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
