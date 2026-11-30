export const createBooking = (payload) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!payload || Object.keys(payload).length === 0) {
        reject(new Error('Пустая заявка'));
      } else {
        resolve({ ok: true });
      }
    }, 700);
  });
};