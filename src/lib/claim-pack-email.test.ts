import { beforeEach, describe, expect, it, vi } from 'vitest'
import { sendClaimPackDownloadEmail, sendClaimPackRefundEmail } from './claim-pack-email.server'
import { sendTemplateEmail } from './email-templates/send-email'

vi.mock('./email-templates/send-email', () => ({ sendTemplateEmail: vi.fn() }))

describe('Claim Pack purchase emails use Lovable', () => {
  beforeEach(() => vi.clearAllMocks())

  it('sends the buyer their exact expiring download link, without an attachment', async () => {
    vi.mocked(sendTemplateEmail).mockResolvedValue({ sent: true })
    await sendClaimPackDownloadEmail({ orderId: 'order-1', email: 'buyer@example.com', packName: 'Claim Pack', downloadUrl: 'https://www.reviewthengo.com/pack-download?token=test', tokenHash: 'hash-1' })
    expect(sendTemplateEmail).toHaveBeenCalledWith('claim-pack-download', 'buyer@example.com', {
      templateData: { packName: 'Claim Pack', downloadUrl: 'https://www.reviewthengo.com/pack-download?token=test' },
      idempotencyKey: 'claim-pack-download-order-1-hash-1', essential: true,
    })
  })

  it('uses the same refund key on retries so the refund notice is not duplicated', async () => {
    vi.mocked(sendTemplateEmail).mockResolvedValue({ sent: true })
    await sendClaimPackRefundEmail('order-1', 'buyer@example.com')
    await sendClaimPackRefundEmail('order-1', 'buyer@example.com')
    expect(sendTemplateEmail).toHaveBeenNthCalledWith(1, 'claim-pack-refund', 'buyer@example.com', { idempotencyKey: 'claim-pack-refund-order-1', essential: true })
    expect(sendTemplateEmail).toHaveBeenNthCalledWith(2, 'claim-pack-refund', 'buyer@example.com', { idempotencyKey: 'claim-pack-refund-order-1', essential: true })
  })

  it('does not retry around a suppressed recipient', async () => {
    vi.mocked(sendTemplateEmail).mockResolvedValue({ sent: false, reason: 'recipient_suppressed' })
    expect(await sendClaimPackRefundEmail('order-1', 'buyer@example.com')).toEqual({ sent: false, reason: 'recipient_suppressed' })
    expect(sendTemplateEmail).toHaveBeenCalledTimes(1)
  })

  it('propagates a failed send for the verified payment notification to retry', async () => {
    vi.mocked(sendTemplateEmail).mockRejectedValue(new Error('sending domain unverified'))
    await expect(sendClaimPackRefundEmail('order-1', 'buyer@example.com')).rejects.toThrow('sending domain unverified')
  })
})