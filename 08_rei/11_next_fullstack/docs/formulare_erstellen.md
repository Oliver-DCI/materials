## Wie man Formulare mit Serveraktionen erstellt
"React Server Actions sind ServerfunktionenDiese Aktionen werden auf dem Server ausgeführt und können in Server- und Clientkomponenten zur Verarbeitung von Formularübermittlungen aufgerufen werden. Diese Anleitung zeigt Ihnen, wie Sie Formulare in Next.js mit Serveraktionen erstellen.[Wie man Formulare mit Serveraktionen erstellt](https://nextjs.org/docs/app/guides/forms)".


**Beispiel:**
```tsx
export default function Page() {
  async function createInvoice(formData: FormData) {
    'use server'
 
    const rawFormData = {
      customerId: formData.get('customerId'),
      amount: formData.get('amount'),
      status: formData.get('status'),
    }
 
    // mutate data
    // revalidate the cache
  }
 
  return <form action={createInvoice}>...</form>
}
```

### Wichtigen Themen in dieser Link
- Validierungsfehler
- Formularvalidierung

---

<div align="center">
  <a href="../README.md">⬅️ Go home 🏠</a>
</div>

---