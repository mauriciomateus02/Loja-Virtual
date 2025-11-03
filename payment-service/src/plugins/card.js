export const Card = {
  id: 'card',
  async pay({ amount, cardInfo }) {
    return { status: 'success', provider: 'card', txId: `CARD-${Date.now()}` };
  }
};
