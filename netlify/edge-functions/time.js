// Gives every browser the same clock to work out the frame and music position.
export default () => Response.json(
  { now: Date.now() },
  { headers: { 'cache-control': 'no-store' } }
);

export const config = { path: '/time' };
