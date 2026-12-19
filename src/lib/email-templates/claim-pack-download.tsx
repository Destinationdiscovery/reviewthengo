import { Body, Button, Container, Head, Heading, Html, Preview, Text } from '@react-email/components'
import type { TemplateEntry } from './registry'

interface Props { packName?: string; downloadUrl?: string }

function ClaimPackDownload({ packName = 'Claim Pack', downloadUrl }: Props) {
  return (
    <Html lang="en" dir="ltr">
      <Head />
      <Preview>Your ReviewThenGo {packName} download link</Preview>
      <Body style={{ backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif', color: '#0C2A42' }}>
        <Container style={{ maxWidth: '560px', padding: '32px 24px' }}>
          <Text style={{ color: '#0A5C8E', fontWeight: 'bold' }}>ReviewThenGo</Text>
          <Heading>Your {packName} download</Heading>
          <Text>Thank you for your purchase. Use the link below to download your PDF and editable DOCX templates together in one ZIP file.</Text>
          {downloadUrl ? <Button href={downloadUrl} style={{ backgroundColor: '#0A5C8E', color: '#ffffff', padding: '14px 22px', borderRadius: '4px' }}>Download your pack</Button> : <Text>Your download link is available on your checkout success page.</Text>}
          <Text>The link works for 7 days and up to 5 downloads. Keep this email. If the pack is still being prepared, try the same link again shortly.</Text>
          <Text>For help, use the contact details at www.reviewthengo.com/about. Do not reply to this automated email.</Text>
          <Text style={{ color: '#4C6779', fontSize: '13px' }}>General information templates only, not legal advice. The airline decides your claim. No payout is promised.</Text>
        </Container>
      </Body>
    </Html>
  )
}

export const template = {
  component: ClaimPackDownload,
  subject: 'Your ReviewThenGo Claim Pack download',
  displayName: 'Claim Pack purchase and download',
  previewData: { packName: 'Claim Pack', downloadUrl: 'https://www.reviewthengo.com/pack-download?token=preview-only' },
} satisfies TemplateEntry