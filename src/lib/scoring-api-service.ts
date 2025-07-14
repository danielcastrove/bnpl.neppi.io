export async function getCreditScore(data: any): Promise<{ creditLimit: number }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const randomLimit = Math.floor(Math.random() * (3000 - 300 + 1)) + 300; // Límite entre $300 y $3000
      resolve({ creditLimit: randomLimit });
    }, 2000); // Simular un retraso de 2 segundos
  });
}
