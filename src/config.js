// Dados de contato usados pelo site.
// Preencha `whatsapp` (somente dígitos, com DDI, ex.: '5511999999999') e `cnpj`
// para que o botão de WhatsApp e o CNPJ do rodapé apareçam. Vazio = oculto.
export const contact = {
  email: 'contato@megon.com.br',
  whatsapp: '',
  cnpj: '19.153.736/0001-28',
  typeform: 'https://form.typeform.com/to/qxgPnGmj'
}

export function whatsappLink(message) {
  if (!contact.whatsapp) {
    return ''
  }

  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`
}
