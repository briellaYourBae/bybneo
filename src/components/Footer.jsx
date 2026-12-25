import { useLanguage } from '../i18n/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer>
      © {new Date().getFullYear()} BrieLLa. {t.footer}
    </footer>
  )
}
