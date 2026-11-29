// Servicio de envío de mails (simulado: escribe en consola).
// Si la consigna pide avisar por mail, el caso de uso lo recibe inyectado desde la factory.
function createMailService() {
  return {
    async enviar(destinatario, asunto, cuerpo) {
      console.log(`[MAIL] Para: ${destinatario} | Asunto: ${asunto} | ${cuerpo}`);
    },
  };
}

export default createMailService;
