export const Pix = {
  id: 'pix',
  async pay({ amount, orderId, user }) {
    return { status: 'success', provider: 'pix', txId: `PIX-${Date.now()}` };
  }
};
