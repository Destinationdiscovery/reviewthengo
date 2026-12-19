import { Body, Container, Head, Heading, Html, Preview, Text } from '@react-email/components'
import type { TemplateEntry } from './registry'

function ClaimPackRefund() {
  return (
    <Html lang="en" dir="ltr">
      <Head />
      <Preview>Your Claim Pack refund and download access update</Preview>
      <Body style={{ backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif', color: '#0C2A42' }}>
        <Container style={{ maxWidth: '560px', padding: '32px 24px' }}>
          <Text style={{ color: '#0A5C8E', fontWeight: 'bold' }}>ReviewThenGo</Text>
          <Heading>Your Claim Pack refund</Heading>
          <Text>Your Claim Pack payment has been refunded to your original payment method. Your bank or payment provider determines when the refund appears.</Text>
          <Text>Your download links have been revoked and no longer work.</Text>
          <Text>For help, use the contact details at www.reviewthengo.com/about. Do not reply to this automated email.</Text>
        </Container>
      </Body>
    </Html>
  )
}

export const template = {
  component: ClaimPackRefund,
  subject: 'Your ReviewThenGo Claim Pack refund',
  displayName: 'Claim Pack refund confirmation',
  previewData: {},
} satisfies TemplateEntry