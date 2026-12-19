import { sendTemplateEmail } from './email-templates/send-email'

// These are records of a buyer's purchase or refund, not marketing emails.
export function sendClaimPackDownloadEmail(args: { orderId: string; email: string; packName: string; downloadUrl: string; tokenHash: string }) {
  return sendTemplateEmail('claim-pack-download', args.email, {
    templateData: { packName: args.packName, downloadUrl: args.downloadUrl },
    idempotencyKey: `claim-pack-download-${args.orderId}-${args.tokenHash}`,
    essential: true,
  })
}

export function sendClaimPackRefundEmail(orderId: string, email: string) {
  return sendTemplateEmail('claim-pack-refund', email, {
    idempotencyKey: `claim-pack-refund-${orderId}`,
    essential: true,
  })
}